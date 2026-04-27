from fastapi import FastAPI, APIRouter, Body
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

api_router = APIRouter(prefix="/api")


# -------------------------------
# Mock in-memory history
# -------------------------------

history_store = {}


# -------------------------------
# BASIC ROUTES
# -------------------------------

@api_router.get("/")
async def root():
    return {
        "message":"Hello World"
    }


@api_router.get("/status")
async def get_status():
    return []


# -------------------------------
# HISTORY
# -------------------------------

@api_router.get("/profile/history/{session_id}")
async def get_history(session_id:str):

    return {
        "items":history_store.get(
            session_id,
            []
        )
    }


# -------------------------------
# URL PROFILER
# -------------------------------

@api_router.post("/profile/url")
async def profile_url(payload:dict=Body(...)):

    session_id=payload.get(
        "session_id",
        "default"
    )

    record={

      "id":"1",

      "profile_type":"url",

      "label":payload.get(
        "url",
        "https://google.com"
      ),

      "result":{

        "overall_score":78,

        "status_code":200,

        "size_kb":77.36,

        "content_type":"text/html",

        "server":"mock-server",

        "host":"example.com",

        "ip":"142.250.183.14",

        "timings":{
          "dns_ms":21.95,
          "tcp_ms":25.57,
          "tls_ms":53.22,
          "ttfb_ms":104.22,
          "download_ms":74.81,
          "total_ms":279.77
        },

        "vitals":{
          "dns":82,
          "tcp":74,
          "tls":70,
          "ttfb":48,
          "download":90,
          "size":88
        }

      },

      "created_at":"2026-04-24T00:00:00",

      "ai_insight":""

    }


    if session_id not in history_store:
        history_store[session_id]=[]

    history_store[session_id].insert(
        0,
        record
    )


    return {
        "id":"1",
        "result":record["result"]
    }



# -------------------------------
# CODE PROFILER
# -------------------------------

@api_router.post("/profile/code")
async def profile_code(payload:dict=Body(...)):

    session_id=payload.get(
        "session_id",
        "default"
    )

    record={

      "id":"2",

      "profile_type":"code",

      "label":"Python Snippet",

      "result":{
        "ok":True,
        "avg_ms":24.7,
        "min_ms":20.0,
        "max_ms":30.0,
        "median_ms":24.0,
        "stdev_ms":3.6,
        "total_ms":123.5,
        "peak_memory_kb":88.2,
        "iterations":5,
        "durations_ms":[20,22,24,27,30]
      },

      "created_at":"2026-04-24T00:00:00",

      "ai_insight":""

    }


    if session_id not in history_store:
        history_store[session_id]=[]

    history_store[session_id].insert(
        0,
        record
    )


    return {
        "id":"2",
        "result":record["result"]
    }



# -------------------------------
# DYNAMIC AI INSIGHT
# -------------------------------

@api_router.post("/profile/ai-insight")
async def ai_insight(payload:dict=Body(...)):

    data=payload.get(
        "profile_data",
        {}
    )

    timings=data.get(
        "timings",
        {}
    )

    ttfb=timings.get(
        "ttfb_ms",
        0
    )

    dns=timings.get(
        "dns_ms",
        0
    )


    if ttfb>80:

        insight="""
High TTFB detected.

Backend response latency is dominant.

Recommendations:
- Add CDN caching
- Optimize database queries
- Reduce server processing time
"""

    elif dns>40:

        insight="""
DNS lookup appears slow.

Recommendations:
- Use faster DNS provider
- Enable DNS prefetch
- Reduce domain redirects
"""

    else:

        insight="""
Performance looks healthy.

Recommendations:
- Minor compression tuning
- Monitor long-term latency
"""


    return {
        "insight":insight
    }



# -------------------------------
# REGISTER ROUTER
# -------------------------------

app.include_router(
api_router
)



# -------------------------------
# CORS
# -------------------------------

app.add_middleware(
    CORSMiddleware,

    allow_origins=[
      "http://localhost:3000",
      "http://127.0.0.1:3000"
    ],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"],
)

