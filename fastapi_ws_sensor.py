from fastapi import FastAPI, WebSocket, WebSocketDisconnect
import asyncio
from datetime import datetime
import random

app = FastAPI()


async def generate_sensor_string(count: int) -> str:
    """Generate a semicolon-separated string matching the SensorData struct:

    struct SensorData
    {
        int32_t hours;
        int32_t minutes;
        int32_t seconds;
        int32_t count;
        bool gps;
        bool sd;
        float voltage;
        float val_f[6];
    };

    The string format produced: hours;minutes;seconds;count;gps;sd;voltage;v0;v1;v2;v3;v4;v5
    Booleans are represented as 1 (true) or 0 (false). Floats use standard decimal notation.
    """
    now = datetime.utcnow()
    hours = now.hour
    minutes = now.minute
    seconds = now.second

    gps = 1 if random.random() > 0.1 else 0  # 90% chance gps OK
    sd = 1 if random.random() > 0.05 else 0   # 95% chance sd OK

    # Simulate voltage and 6 float sensor values
    voltage = round(3.3 + random.uniform(-0.1, 0.1), 3)
    val_f = [round(random.uniform(-100.0, 100.0), 3) for _ in range(6)]

    parts = [str(hours), str(minutes), str(seconds), str(count), str(gps), str(sd), f"{voltage:.3f}"]
    parts += [f"{v:.3f}" for v in val_f]
    return ";".join(parts)


@app.websocket("/ws/sensor")
async def websocket_sensor_endpoint(websocket: WebSocket):
    await websocket.accept()
    count = 0
    try:
        # Optionally receive a first message with configuration from client
        # with a timeout to not block indefinitely
        try:
            await asyncio.wait_for(websocket.receive_text(), timeout=0.1)
            # You can parse `data` to configure the stream (e.g., rate), currently ignored
        except asyncio.TimeoutError:
            pass

        while True:
            payload = await generate_sensor_string(count)
            await websocket.send_text(payload)
            count += 1
            # send every 1 second by default; adjust sleep to change rate
            await asyncio.sleep(1.0)

    except WebSocketDisconnect:
        # client disconnected
        return
    except Exception as e:
        # try to inform client about an error, then close
        try:
            await websocket.send_text(f"ERROR;{str(e)}")
        except Exception:
            pass
        await websocket.close()


# If you want to run with `python fastapi_ws_sensor.py`, include a small uvicorn launcher
if __name__ == "__main__":
    import uvicorn
    uvicorn.run("fastapi_ws_sensor:app", host="0.0.0.0", port=8000, reload=True)
