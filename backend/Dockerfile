# Build
FROM golang:1.22 as builder
WORKDIR /app
COPY go.mod go.sum ./
RUN go mod download
COPY . .
RUN CGO_ENABLED=0 GOOS=linux go build -o server

# Run
FROM gcr.io/distroless/base-debian12
ENV PORT=8080
WORKDIR /app
COPY --from=builder /app/server /app/server
CMD ["/app/server"]
