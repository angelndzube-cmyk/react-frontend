export default function HeroCard(props) {
  return (
    <div style={{ background: '#e9ecef', padding: '30px', borderRadius: '10px', margin: '20px',color: 'black' }}>
      <h1>Hello, world!</h1>
      <p>{props.children ? props.children : 'This is a simple hero unit, a simple jumbotron-style component for calling extra attention to featured content or information.'}</p>
      <button>Learn more</button>
    </div>
  );
}