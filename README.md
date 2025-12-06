# ridge-viz

This is a small visualization app for exploring kernalized ridge regression. It runs in a Python Flask app, serving up a React front-end for an interactive UI.

## Setup

From the 'backend' directory, setup a Python virtualenv (Python 3.12+) and install libraries from the requirements file:
```
python3.12 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

From the 'frontend' directory, first make sure you're using Node 24. This project supports NVM, so you can just do `nvm use` if you have it installed.
```
frontend % nvm use
Found '.nvmrc' with version <24>
Now using node v24.11.1 (npm v11.6.2)
frontend % node --version
v24.11.1
```

Now just install packages with `npm i` and your frontend will be ready to go.

## Running

Once you have the Python virtual environment setup and all the frontend packages installed, just run `./run.sh` from your Python virtual environment.
This probably looks something like this:
```
ridge-viz % source backend/venv/bin/activate
((venv) ) ridge-viz % ./run.sh
```

This script currently builds the frontend, copies it over to the backend, and starts up the Flask server to run everything.
