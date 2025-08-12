export default function Contact() {
  return (
    <div>
      
      <h1>Contact Me</h1>
      <p>Feel free to reach out using the form below:</p>
      
      <form style={{ display: 'flex', flexDirection: 'column', width: '300px' }}>
        <input type="text" placeholder="Your Name" style={{ marginBottom: '10px', padding: '8px' }} />
        <input type="email" placeholder="Your Email" style={{ marginBottom: '10px', padding: '8px' }} />
        <textarea placeholder="Your Message" style={{ marginBottom: '10px', padding: '8px' }}></textarea>
        <button type="submit" style={{ padding: '10px', background: '#222', color: 'white', border: 'none' }}>
          Send
        </button>
      </form>
    </div>
  );
}