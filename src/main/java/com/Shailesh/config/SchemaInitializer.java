package com.Shailesh.config;

import org.springframework.beans.BeansException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.beans.factory.config.BeanPostProcessor;
import org.springframework.stereotype.Component;

import javax.sql.DataSource;
import java.sql.Connection;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.regex.Pattern;

/**
 * Ensures the configured PostgreSQL schema exists before Hibernate initializes tables.
 */
@Component
public class SchemaInitializer implements BeanPostProcessor {

    private static final Pattern VALID_SCHEMA = Pattern.compile("^[a-zA-Z_][a-zA-Z0-9_]*$");

    @Value("${spring.jpa.properties.hibernate.default_schema:sahayta}")
    private String schema;

    @Override
    public Object postProcessAfterInitialization(Object bean, String beanName) throws BeansException {
        if (bean instanceof DataSource dataSource && schema != null && !schema.isBlank()) {
            if (!VALID_SCHEMA.matcher(schema).matches()) {
                throw new IllegalArgumentException("Invalid schema name: " + schema);
            }
            try (Connection conn = dataSource.getConnection();
                 Statement stmt = conn.createStatement()) {
                stmt.execute("CREATE SCHEMA IF NOT EXISTS " + schema);
            } catch (SQLException e) {
                throw new IllegalStateException("Failed to initialize database schema: " + schema, e);
            }
        }
        return bean;
    }
}
