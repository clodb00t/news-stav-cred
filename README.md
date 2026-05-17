# news-stav-cred

Credibility tooling and experiments for news analysis.

## Contents

- `src/adapter.js`: Adapter for the NewsGuard-AI classifier.
- `tests/test_adapter.js`: Basic smoke test for the adapter.
- `self-host.sh`: Script to help set up a local instance of the NewsGuard-AI classifier.

## NewsGuard-AI Adapter

The adapter connects to a NewsGuard-AI endpoint (default: `https://newsguard-backend.onrender.com/predict`) to score text for credibility.

### Configuration

- `NEWSGUARD_AI_ENDPOINT`: Set this environment variable to point to a different classifier instance.

## Self-Hosting

You can optionally self-host the classifier model.

### Resource Requirements

- **CPU**: 4+ cores recommended.
- **RAM**: 8GB minimum, 16GB recommended for optimal performance with transformer models.
- **Disk**: ~2GB for model weights and environment.
- **OS**: Linux/macOS preferred.

### Quick Start

```bash
chmod +x self-host.sh
./self-host.sh
```

Ensure you have Python 3.10+ installed.

## License

MIT
