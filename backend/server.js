const express = require('express');
const cors = require('cors');
const { execFile } = require('child_process');
const path = require('path');
const fs = require('fs');

const app = express();
app.use(cors());

// Select executable based on platform
const exeName = process.platform === 'win32' ? 'route_engine.exe' : 'route_engine';
const exePath = path.join(__dirname, exeName);

app.get('/api/route', (req, res) => {
    const { from, to } = req.query;

    if (!from || !to) {
        return res.status(400).json({ error: "Missing 'from' or 'to' parameters" });
    }

    if (!fs.existsSync(exePath)) {
        return res.status(500).json({ error: "Backend engine not compiled. Please run g++ route_engine.cpp -o route_engine.exe inside the backend folder." });
    }

    execFile(exePath, [from, to], (error, stdout, stderr) => {
        if (error) {
            console.error(`exec error: ${error}`);
            return res.status(500).json({ error: "C++ Execution failed. Ensure source and destination names are exact.", details: stderr });
        }
        
        try {
            const result = JSON.parse(stdout);
            res.json(result);
        } catch (e) {
            console.error("Failed to parse JSON output: ", stdout);
            res.status(500).json({ error: "Invalid response from C++ engine", raw_output: stdout });
        }
    });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`UrbanLine C++ Routing Engine running on http://localhost:${PORT}`);
});
