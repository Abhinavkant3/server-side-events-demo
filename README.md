# Live Server Monitor - Server-Sent Events Demo

A minimal JavaScript webapp demonstrating **Server-Sent Events (SSE)** with a real-time server monitoring use case.

## What is Server-Sent Events (SSE)?

SSE enables servers to push real-time updates to web clients over HTTP. Unlike WebSockets, SSE is:
- **Unidirectional** (server → client only)
- **Built on HTTP** (works through most firewalls)
- **Auto-reconnects** (handles dropped connections automatically)
- **Simpler** than WebSockets for one-way data streams

## Features

✅ Real-time CPU, Memory, and Connection metrics  
✅ Live event log  
✅ Visual connection status indicator  
✅ Minimal code (~150 lines total)  
✅ No external dependencies (pure Node.js)

## How to Run

1. **Install Node.js** (if not already installed)

2. **Start the server:**
   ```bash
   node server.js
   ```

3. **Open your browser:**
   ```
   http://localhost:3000
   ```

4. **See it in action:**
   - Watch metrics update every 2 seconds
   - Open multiple browser tabs to see connection count increase
   - Check the browser DevTools Network tab to see the SSE connection

## How It Works

### Server (`server.js`)
- Creates an HTTP server on port 3000
- `/` serves the HTML page
- `/events` establishes SSE connection with proper headers
- Broadcasts random metrics to all connected clients every 2 seconds

### Client (`index.html`)
- Uses `EventSource` API to connect to `/events`
- Listens for messages and updates the UI
- Handles connection status (open/error)
- Displays metrics and event log

## Key SSE Concepts

### Server Headers
```javascript
{
  'Content-Type': 'text/event-stream',
  'Cache-Control': 'no-cache',
  'Connection': 'keep-alive'
}
```

### Message Format
```
data: {"cpu": 45, "memory": 1234, "connections": 2}\n\n
```

### Client Connection
```javascript
const eventSource = new EventSource('/events');
eventSource.onmessage = (event) => {
  const data = JSON.parse(event.data);
  // Update UI
};
```

## Use Cases for SSE

- Live dashboards and monitoring
- Real-time notifications
- Live sports scores
- Stock price tickers
- Social media feeds
- Server logs streaming
- Progress updates for long-running tasks

## Browser Support

✅ Chrome/Edge  
✅ Firefox  
✅ Safari  
✅ Opera  
❌ Internet Explorer (not supported)

## License

Free to use and modify!
