# Variables
IMAGE_NAME := frontend
TAG := latest
DOCKER_FILE := Dockerfile
BUILD_CONTEXT := .
ENV_FILE := .env
PORT := 3000
HOST_PORT := 3000
BUILD_CPU := 1
BUILD_MEM := 7g
RUN_CPU := 1
RUN_MEM := 2g

# Build the Docker image
build:
	DOCKER_BUILDKIT=1 docker buildx build --build-arg BUILDKIT_SANDBOX_UNRESTRICTED=false \
		--build-arg BUILDKIT_SANDBOX_CPU=$(BUILD_CPU) \
		--build-arg BUILDKIT_SANDBOX_MEM=$(BUILD_MEM) \
		--no-cache \
		-t $(IMAGE_NAME):$(TAG) --file $(DOCKER_FILE) $(BUILD_CONTEXT)

# Run the Docker container
run:
	docker run --rm -it --init --env-file $(ENV_FILE) --cpus=$(RUN_CPU) --memory=$(RUN_MEM) \
		-p $(PORT):$(HOST_PORT) $(IMAGE_NAME):$(TAG)

# Clean up (optional, e.g., remove dangling images)
clean:
	docker image prune -f

.PHONY: build run clean