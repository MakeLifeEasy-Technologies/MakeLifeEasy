Here are the steps from the beginning. Keep the frontend and backend in **separate terminals**.

### Backend terminal

1. In VS Code, select **Terminal → New Terminal**.
2. Go to the backend directory:

   ```bash
   cd /Users/aravindhraam/Downloads/careers/MakeLifeEasy/backend
   ```

3. Your earlier shell `PATH` was missing macOS system commands. Restore it in this terminal:

   ```bash
   export PATH="/opt/homebrew/bin:/opt/homebrew/sbin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin:/opt/local/bin:/opt/local/sbin"
   ```

4. Activate the backend virtual environment:

   ```bash
   source .venv/bin/activate
   ```

   The prompt should now begin with `(.venv)`. Check that Python comes from the environment:

   ```bash
   which python
   ```

   It should show a path ending in `python`.

5. PostgreSQL isn’t running yet, so start the API without running migrations:

   ```bash
   uvicorn app.main:app --reload --port 8000
   ```

   API docs: [http://localhost:8000/docs](http://localhost:8000/docs).

When PostgreSQL is running, stop Uvicorn with **Ctrl+C**, then run the migration and restart it:

```bash
alembic upgrade head
uvicorn app.main:app --reload --port 8000
```

### Frontend terminal

Open **another** terminal and run:

```bash
cd /Users/aravindhraam/Downloads/careers/MakeLifeEasy
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000). The same instructions are in RUN_GUIDE.md.