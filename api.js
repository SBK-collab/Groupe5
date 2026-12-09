const API_URL = "http://localhost:3000"

export async function envoi (e) {
    const reponse = await fetch(`${API_URL}/depenses`, {
        method: 'POST',
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(e),
    });
    if (!reponse.ok) throw new Error(`Erreure ${reponse.status}`);
    
    return reponse.json
}