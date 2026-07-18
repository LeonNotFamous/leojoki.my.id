<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Payment | Store By Exited</title>

<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;500;700&display=swap" rel="stylesheet">

<style>
*{
    margin:0;
    padding:0;
    box-sizing:border-box;
    font-family:'Poppins',sans-serif;
}

body{
    background:linear-gradient(135deg,#0f172a,#020617,#111827);
    display:flex;
    justify-content:center;
    align-items:center;
    min-height:100vh;
    color:#fff;
    padding:20px;
}

.card{
    width:100%;
    max-width:450px;
    background:rgba(255,255,255,.08);
    backdrop-filter:blur(15px);
    border:1px solid rgba(255,255,255,.15);
    border-radius:20px;
    padding:20px;
    box-shadow:0 0 30px rgba(0,255,255,.2);
    animation:fade .8s;
}

.profile-logo{
    display:flex;
    justify-content:center;
    margin-bottom:25px;
}

.profile-logo img{
    width:140px;
    height:140px;
    border-radius:50%;
    object-fit:cover;
    border:4px solid #00e5ff;
    box-shadow:0 0 20px #00e5ff;
}

.payment{
    background:rgba(255,255,255,.05);
    border-radius:15px;
    padding:15px;
    margin-bottom:15px;
    text-align:center;
}

.pay-logo{
    width:80px;
    margin-bottom:10px;
    animation:logoSpin 5s linear infinite,
              logoGlow 2s ease-in-out infinite alternate;
}

@keyframes logoSpin{
    0%{
        transform:rotateY(0deg);
    }
    100%{
        transform:rotateY(360deg);
    }
}

@keyframes logoGlow{
    from{
        filter:drop-shadow(0 0 5px #00e5ff);
    }
    to{
        filter:drop-shadow(0 0 18px #00ff99);
    }
}

.qris-image{
    width:100%;
    border-radius:10px;
    margin:15px 0;
}

.number{
    font-size:22px;
    font-weight:bold;
    color:#00ff99;
    word-break:break-word;
}

button{
    width:100%;
    margin-top:10px;
    padding:12px;
    border:none;
    border-radius:12px;
    background:linear-gradient(45deg,#00d4ff,#00ff88);
    font-weight:bold;
    cursor:pointer;
}

.payment h3{
    margin-bottom:10px;
    font-size:28px;
    font-weight:700;
    text-transform:uppercase;
    letter-spacing:3px;
    background:linear-gradient(
        90deg,
        #00e5ff,
        #00ff99,
        #ffffff,
        #00e5ff
    );
    background-size:300%;
    -webkit-background-clip:text;
    -webkit-text-fill-color:transparent;
    animation:textMove 3s linear infinite,
              textGlow 1.5s ease-in-out infinite alternate,
              textFloat 2s ease-in-out infinite;
}

@keyframes textMove{
    0%{
        background-position:0%;
    }
    100%{
        background-position:300%;
    }
}

@keyframes textGlow{
    from{
        filter:drop-shadow(0 0 5px #00e5ff)
               drop-shadow(0 0 10px #00e5ff);
    }
    to{
        filter:drop-shadow(0 0 15px #00ff99)
               drop-shadow(0 0 25px #00ff99);
    }
}

@keyframes textFloat{
    0%,100%{
        transform:translateY(0);
    }
    50%{
        transform:translateY(-3px);
    }
}

#toast{
    position:fixed;
    bottom:20px;
    left:50%;
    transform:translateX(-50%);
    background:#00c853;
    padding:10px 18px;
    border-radius:10px;
    opacity:0;
    transition:.3s;
}

@keyframes fade{
    from{opacity:0;transform:translateY(30px);}
    to{opacity:1;transform:translateY(0);}
}
</style>
</head>

<body>

<div class="card">

<div class="profile-logo">
<img src="https://files.catbox.moe/devwcs.jpg" alt="Logo">
</div>

<div class="payment">
<img src="https://upload.wikimedia.org/wikipedia/commons/7/72/Logo_dana_blue.svg" class="pay-logo">
<h3>DANA</h3>
<p class="owner-name">TATANG TARYADI</p>
<div class="number" id="dana">081234567890</div>
<button onclick="copyText('dana')">📋 Salin Nomor DANA</button>
</div>

<div class="payment">
<img src="https://upload.wikimedia.org/wikipedia/commons/8/86/Gopay_logo.svg" class="pay-logo">
<h3>GoPay</h3>
<p class="owner-name">TIDAK ADA</p>
<div class="number" id="gopay">081234567890</div>
<button onclick="copyText('gopay')">📋 Salin Nomor GoPay</button>
</div>

<div class="payment">
<img src="https://upload.wikimedia.org/wikipedia/commons/e/eb/Logo_ovo_purple.svg" class="pay-logo">
<h3>OVO</h3>
<p class="owner-name">TIDAK ADA</p>
<div class="number" id="ovo">081234567890</div>
<button onclick="copyText('ovo')">📋 Salin Nomor OVO</button>
</div>

</div>

<div id="toast">✅ Nomor berhasil disalin!</div>

<script>
function copyText(id){
const text=document.getElementById(id).innerText;

navigator.clipboard.writeText(text).then(()=>{
const toast=document.getElementById("toast");
toast.style.opacity="1";

setTimeout(()=>{
toast.style.opacity="0";
},2000);
});
}
</script>

</body>
</html>
