FROM python:3.12-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    HIMALOOM_HOST=0.0.0.0 \
    HIMALOOM_PORT=8000 \
    HIMALOOM_DATA_DIR=/app/data

WORKDIR /app
COPY . /app
RUN mkdir -p /app/data \
    && useradd --system --create-home --uid 10001 appuser \
    && chown -R appuser:appuser /app

USER appuser
EXPOSE 8000
VOLUME ["/app/data"]
CMD ["python", "server.py"]
