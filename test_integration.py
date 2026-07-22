
import requests
import time
import subprocess
import sys
import os
import json

# Start Server
print("Starting server...")
server_process = subprocess.Popen(
    [sys.executable, "backend.py"],
    stdout=subprocess.PIPE,
    stderr=subprocess.PIPE,
    text=True
)

# Wait for server to startup
time.sleep(5)

BASE_URL = "http://127.0.0.1:5000"

try:
    # 1. Health Check
    print("Checking health...")
    try:
        resp = requests.get(f"{BASE_URL}/api/health")
        print(f"Health: {resp.json()}")
    except Exception as e:
        print(f"Server not responding: {e}")
        # Print logs
        outs, errs = server_process.communicate(timeout=1)
        print("STDOUT:", outs)
        print("STDERR:", errs)
        sys.exit(1)

    # 2. Submit Job
    print("\nSubmitting Job...")
    # TnpB ISDra2 (TTGAT) guide example
    # Sequence needs to contain the target
    # PAM (TTGAT) + Spacer (20bp)
    pam = "TTGAT"
    spacer = "GACTGCTAGCTAGCTAGCTA"
    full_seq = "AAAA" + pam + spacer + "AAAA"
    
    payload = {
        "mode": "sequence",
        "sequence": full_seq,
        "sequenceName": "TestSeq",
        "genome": "Escherichia_coli_K12_ASM584v2", # Small genome for speed
        "protein": "tnpb_isdra2"
    }
    
    resp = requests.post(f"{BASE_URL}/api/submit_job", json=payload)
    data = resp.json()
    job_id = data['jobId']
    print(f"Job ID: {job_id}")

    # 3. Trigger Analysis (Mocking what frontend does)
    print("Triggering Analysis...")
    
    # We need to construct the input payload that the frontend usually constructs
    # The backend expects 'guides' in the analysis payload
    analysis_payload = {
        "genome": "Escherichia_coli_K12_ASM584v2",
        "proteinConfig": {
            "pamOrientation": "5prime",
            "pamSequence": "TTGAT"
        },
        "geneInfo": {"chromosome": "Test"},
        "guides": [
            {
                "id": "g1",
                "spacer": spacer,
                "pam": pam,
                "genomicPosition": 5,
                "strand": "+"
            }
        ]
    }
    
    resp = requests.post(f"{BASE_URL}/api/job/{job_id}/analyze", json=analysis_payload)
    print("Analyze response:", resp.json())

    # 4. Poll Status
    print("\nPolling Status...")
    for i in range(20):
        resp = requests.get(f"{BASE_URL}/api/job/{job_id}/status")
        status = resp.json()
        print(f"Status: {status['status']} - {status.get('progress', {}).get('message')}")
        
        if status['status'] == 'completed':
            break
        if status['status'] == 'failed':
            print("Job Failed!")
            print("Error:", status.get('error'))
            break
        time.sleep(2)

    # 5. Get Results
    print("\nFetching Results...")
    resp = requests.get(f"{BASE_URL}/api/job/{job_id}/results")
    results = resp.json()
    
    guides = results.get('guides', [])
    if guides:
        g = guides[0]
        print(f"Guide: {g['spacer']}")
        print(f"Efficiency Score: {g.get('efficiency')}")
        
        if 'efficiency' in g and g['efficiency'] > 0:
            print("OK SUCCESS: Efficiency score calculated.")
        else:
            print("FAIL FAILURE: Efficiency score missing or zero.")
    else:
        print("FAIL No guides in result.")

except Exception as e:
    print(f"Test Exception: {e}")

finally:
    print("\nStopping server...")
    server_process.terminate()
    try:
        outs, errs = server_process.communicate(timeout=2)
        print("\n--- Server Log (Tail) ---")
        print(errs[-1000:] if errs else "No stderr")
        print(outs[-1000:] if outs else "No stdout")
    except:
        pass
