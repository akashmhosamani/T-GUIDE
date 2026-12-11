import os
def post_fork(server, worker):
    """
    Called just after a worker has been forked.
    We use this to ensure each worker has its own job processing thread.
    """
    server.log.info("Worker spawned (pid: %s)", worker.pid)
    
    # Import the app to get access to initialize_job_queue
    try:
        from backend import initialize_job_queue
        initialize_job_queue()
        server.log.info("Job queue initialized in worker %s", worker.pid)
    except Exception as e:
        server.log.error("Failed to initialize job queue in worker %s: %s", worker.pid, str(e))

bind = ["0.0.0.0:%s" % os.environ.get("PORT", "5010")]
workers = 1
threads = 8
timeout = 300
accesslog = "backend.log"
errorlog = "backend.log"
loglevel = "info"
