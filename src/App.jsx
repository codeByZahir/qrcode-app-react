import { useState } from "react";
import './App.css'


function App()  {
  const [img,setImg]=useState("/qr.png");
  const [loading,setLoading]=useState(false);
  const [qrData,setQrData]=useState("zahir");
  const [qrSize,setQrSize]=useState("150");


  async function generateQR(){
    setLoading(true);
    try{
      const url = `https://api.qrserver.com/v1/create-qr-code/?size=${qrSize}x${qrSize}&data=${encodeURIComponent(qrData)}`;
      setImg(url);
    }catch(error){
      console.error("Error generating QR code",error);
    }finally{
      setLoading(false);
    } 
  }


  function downloadQR(){
    fetch(img).then((response)=>response.blob()).then((blob)=>{
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "qr.png";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }).catch((error)=>{
      console.error("Enter downloading QR code",error);
    });
  }


  return (
    <div className="app-container">
      <h1>QR Code Generator</h1>
        {img && <img src={img} className="qr-code-img"/>}
        {loading && <p>please wait...</p>}
        <div>
            <label htmlFor="dataInput" className="input-label">Data For QR Code</label>
            <input type="text" value={qrData} id="dataInput" placeholder="Enter data for QR code" onChange={(e)=>setQrData(e.target.value)}/>

            <label htmlFor="sizeInput" className="input-label">Image size(e.g,150)</label>
            <input type="text" value={qrSize} id="sizeInput" placeholder="Enter image size for QR" onChange={(e)=>setQrSize(e.target.value)} />

            <button className="generate-btn" disabled={loading} onClick={generateQR}>Generate QR Code</button>
            <button className="download-btn" onClick={downloadQR}>Download QR Code</button>
        </div>
        <p className="footer">Designed by zahir</p>
    </div>
  )
}

export default App
