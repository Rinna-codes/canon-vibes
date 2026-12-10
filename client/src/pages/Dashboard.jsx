import React, {useState, useEffect} from 'react';
import CardPreview from '../components/CardPreview'; 
import { useNavigate, Link} from 'react-router-dom';
import canonBurst from '../assets/canon-vibes-burst.svg';
import SpeechBubble from '../components/SpeechBubble.jsx';

// TODO: Need to create profile and card collection page and add to dashboard navigation links
const dashboardNavItems = [
    {Label: "Profile", to: "/"},
    {Label: "Dashboard", to: "/dashboard"},
    {Label: "Create", to: "/create"},
    {Label: "My Cards", to: "/"},
]

const DashboardPage = () => {
    // create a state variable with a empty array 
    // fetch the cards relative path with useEffect with the token in the header
    // store response in card state variable

    const [cards, setCards] = useState([]);
    const [refresh, setRefresh] = useState(0); // for dashboard to refetch cards after deleting a card
    const navigate = useNavigate();

    useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/api/cards', {
            headers: {
                'Authorization' : `Bearer ${localStorage.getItem('token')}`
            }
        });
        const result = await response.json();
        setCards(result); // store/save in state
      } catch (err) {
        console.error("Error fetching data:", err);
      }
    };

    fetchData();
  }, [refresh]); // refresh the page after any changes to the cards on dashboard

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    navigate('/login');
  };

  const pageForm = {
        webPageGrid: 'bg-white py-12 sm:py-5',
        panelContainer:'mx-auto max-w-7xl px-6 lg:px-8',
        panelGrid: 'grid grid-cols-1 gap-3 lg:grid-cols-7'
  };

  const comicPanels = {
      pageTitlePanel: 'relative flex min-h-45 h-55 flex-col items-center justify-center rounded-lg bg-[#CDB4DB] border-5 border-black shadow-[3px_3px_0_#111] px-8 py-10 sm:col-span-4',
      navHeaderPanel: 'flex min-h-45 flex-col flex-wrap items-center justify-center gap-4 rounded-lg bg-[#A2D2FF] border-5 border-black shadow-[3px_3px_0_#111] gap-x-4 gap-y-3 sm:flex-row lg:col-span-3',
      cardCreationPanel: 'relative flex min-h-45 h-70 flex-col items-center justify-center rounded-lg bg-[#FFC8DD] border-5 border-black shadow-[3px_3px_0_#111] px-8 py-10 sm:col-span-5',
      cardCollectionPanel: 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 place-item-center rounded-[28px] bg-[#A2D2FF] border-5 border-black shadow-[3px_3px_0_#111] gap-5 p-9 lg:col-span-5'
  };

  const comicWording = {
      appTitle: 'relative z-10 -rotate-20 font-comic text-6xl text-white [-webkit-text-stroke:2px_black] text-shadow-[5px_5px_0_#000]',
      navText: 'text-3xl font-comic text-white transition-colors group-hover:text-black group-focus-within:text-black after:absolute after:inset-0 after:content-[""]',
      navHoverLinks: 'group relative transition duration-200 ease-out motion-safe:hover:transition-y-1 motion-safe:hover:scale-110 motion-safe:focus-within:scale-110 motion-safe:active:scale-95',
      cardCreationHeader: 'mb-6 my-3 text-5xl font-comic text-black',
      subText: 'mt-1 mb-8 font-sans text-base text-black/80',
  };

  const formStyles = {
      titleBurst: 'absolute inset-0 h-55 w-full scale-96 object-contain',
      link: 'font-comic font-bold text-black underline hover:text-white',
      success: 'mb-6 rounded-lg border-4 border-black bg-[#F7E96B] px-4 py-2 font-comic font-bold text-black text-3xl'
  };

  return (
    <div className={pageForm.webPageGrid}>
      <div className={pageForm.panelContainer}>
        <div className={pageForm.panelGrid}>

          {/* top left panel, title of dashboard page */}
          <div className={comicPanels.pageTitlePanel}>
              <img src={canonBurst} alt="" className={formStyles.titleBurst}/>
              <p className={comicWording.appTitle}>
                  Dashboard</p>
          </div>

          {/* top right panel, navigation links */}
          <div className={comicPanels.navHeaderPanel}>
              {dashboardNavItems.map((x) => (
                  <div key={x.Label} className={comicWording.navHoverLinks}>
                      <SpeechBubble padding='px-6 py-4'>
                          <Link to={x.to} className={comicWording.navText}>
                              {x.Label}
                          </Link>
                      </SpeechBubble>
                  </div>
              ))}
          </div>

          {/*Card creation panel*/}
          <div className={comicPanels.cardCreationPanel}>
            <hi className={comicWording.cardCreationHeader}>Welcome Back, {localStorage.getItem('username')}!</hi>
            <p className={comicWording.subText}>Your cannons are humming. Ready for the next issue?</p>  
            <button className={formStyles.success} onClick={() => navigate('/create')}>Create a Soundtrack Card</button>
          </div>

          <div className={comicPanels.cardCollectionPanel}>
        
            {cards.slice(0, 6).map(card => (
              // passs functions and card object as prop
              <CardPreview key={card._id} card={card} onDelete={() => setRefresh(prev => prev + 1)}/>))}
          </div>

          <p>You currently have {cards.length} Soundtrack Card(s)</p>
          {cards.length === 0 && <p>You universe is waiting. Create your first Soundtrack Card</p>}

          <button onClick={handleLogout}>Log Out</button>
        </div>
      </div>
    </div>
  );

};

export default DashboardPage;