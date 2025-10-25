export default function Home() {
  return (
    <main style={{
      minHeight:"100vh",
      display:"flex",
      alignItems:"center",
      justifyContent:"center",
      fontFamily:"system-ui,-apple-system,Segoe UI,Roboto,Helvetica,Arial"
    }}>
      <div style={{textAlign:"center", padding:24, maxWidth: 900}}>
        <img src="/logo-placeholder.svg" alt="Mind Voyage Supply Co." style={{width:160, height:"auto", marginBottom:16}} />
        <h1 style={{fontSize:32, margin:0, letterSpacing:1}}>MIND VOYAGE SUPPLY CO.</h1>
        <p style={{fontSize:18, marginTop:8}}>GET INOCK’D UP</p>
        <p style={{marginTop:24, lineHeight:1.5}}>
          Official website coming soon. For inquiries, add your contact section here.
        </p>
      </div>
    </main>
  );
}
