FROM mysql:8.0

# Definir variáveis de ambiente
ENV MYSQL_ROOT_PASSWORD=root
ENV MYSQL_DATABASE=agendamento_devops
ENV MYSQL_USER=devops
ENV MYSQL_PASSWORD=devops

# Copiar script de inicialização do banco
COPY agendament_devops.dump.sql /docker-entrypoint-initdb.d/

# Expor porta do MySQL
EXPOSE 3306