FROM python:3.10-slim

WORKDIR /app

COPY . .

EXPOSE 80

CMD ["python3", "-m", "http.server", "80"]
