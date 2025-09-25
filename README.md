# Fitness Tracker Pro

A modern fitness tracking application built with FastAPI, PostgreSQL, and a responsive frontend.

## Features

- Track workouts with name, duration, and calories burned
- Visualize workout data with interactive charts
- Filter and sort workout history
- Categorize workouts (cardio, strength, yoga, etc.)
- Real-time statistics dashboard

## Tech Stack

### Backend
- FastAPI (Python)
- PostgreSQL
- SQLAlchemy ORM
- Docker

### Frontend
- HTML5/CSS3
- JavaScript
- Chart.js for visualizations
- Responsive design

### Deployment
- Docker containers
- Kubernetes orchestration
- Nginx web server

## Getting Started

### Prerequisites
- Docker and Docker Compose
- Kubernetes cluster (local or cloud)
- Python 3.9+

### Local Development

1. Clone the repository:
```bash
git clone https://github.com/surya-gujja/Build-Something.git
cd fitness_tracker_pro
```

2. Run with Docker Compose:
```bash
docker-compose up -d
```

3. Access the application:
- Frontend: http://localhost:30080
- API: http://localhost:8000/docs

### Kubernetes Deployment

1. Apply Kubernetes configurations:
```bash
kubectl apply -f k8s/postgres.yml
kubectl apply -f k8s/backend.yml
kubectl apply -f k8s/frontend.yml
```

2. Access the application:
- Frontend: http://localhost:30080

## Project Structure

```
fitness_tracker_pro/
├── backend/
│   ├── Dockerfile
│   ├── main.py
│   └── requirements.txt
├── frontend/
│   ├── Dockerfile
│   ├── index.html
│   └── nginx.conf
├── k8s/
│   ├── postgres.yml
│   ├── backend.yml
│   └── frontend.yml
└── docker-compose.yml
```

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a new Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.