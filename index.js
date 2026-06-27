const express = require('express')
const cors = require('cors')
const app = express()

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

//API บวก
app.get('/api/calc/add', (req, res) => {
    let a = req.query.a;
    let b = req.query.b;
    
    let aN = Number(a);
    let bN = Number(b);

    // ดักกรอกมั่ว
    if (isNaN(aN) || isNaN(bN) || a === '' || b === '' || a === undefined || b === undefined) {
        return res.status(400).json({ "error": "ใส่เฉพาะเลขที่ถูกต้องค่ะ!!!" });
    }

    res.json({ "Result": aN + bN });
});

//API ลบ
app.get('/api/calc/subtract', (req, res) => {
    let a = req.query.a;
    let b = req.query.b;
    
    let aN = Number(a);
    let bN = Number(b);

    if (isNaN(aN) || isNaN(bN) || a === '' || b === '' || a === undefined || b === undefined) {
        return res.status(400).json({ "error": "ใส่เฉพาะเลขที่ถูกต้องค่ะ!!!" });
    }

    res.json({ "Result": aN - bN });
});

//API คูณ
app.get('/api/calc/multiply', (req, res) => {
    let a = req.query.a;
    let b = req.query.b;
    
    let aN = Number(a);
    let bN = Number(b);

    if (isNaN(aN) || isNaN(bN) || a === '' || b === '' || a === undefined || b === undefined) {
        return res.status(400).json({ "error": "ใส่เฉพาะเลขที่ถูกต้องค่ะ!!!" });
    }

    res.json({ "Result": aN * bN });
});

// API หาร
app.get('/api/calc/divide', (req, res) => {
    let a = req.query.a;
    let b = req.query.b;
    
    let aN = Number(a);
    let bN = Number(b);

    if (isNaN(aN) || isNaN(bN) || a === '' || b === '' || a === undefined || b === undefined) {
        return res.status(400).json({ "error": "ใส่เฉพาะเลขที่ถูกต้องค่ะ!!!" });
    }

    // ดัก 0 จั้ฟ
    if (bN === 0) {
        return res.status(400).json({ "error": "ห้ามเป็น 0 นะจ๊ะ " });
    }

    res.json({ "Result": aN / bN });
});

app.listen(3000, () => {
    console.log("Server Starts successfully");
    console.log("Start On : http://localhost:3000/" ) ;
})