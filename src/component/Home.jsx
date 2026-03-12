import SpotlightCard from './components/SpotlightCard';

function Home() {
  return (
    <div className="p-10 bg-black min-h-screen">
      <SpotlightCard>
        <h2 className="text-white text-xl">Innovative Solutions</h2>
        <p className="text-gray-400">Hover over me to see the spotlight effect.</p>
      </SpotlightCard>
    </div>
  );
}