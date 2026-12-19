// <CardPreview card={card} /> // So that each card data will pass through this code
import { useNavigate } from 'react-router-dom';
import deleteButton from '../assets/deleteButton.svg';

const CardPreview = ({card, onDelete}) => {
    // displays a card preview 
    // superhero name, delete button, superhero image

    const navigate = useNavigate();

    // TODOL: Put the Delete feature on the card viewing page 
    const handleDelete = async () => {
        // get card id to delete 
        try {
            const response = await fetch(`/api/cards/${card._id}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
            });

            if (!response.ok) {
                throw new Error('Failed to delete card');
            }

            await response.json();
            onDelete();
        } catch (error) {
            console.error(error);
        }
    };


    // Following the "Card with badge" on Tailwind card example reference
    const cardPreviewLayout = {
        cardsLayout: 'flex flex-col min-h-60 w-65 rounded-[10px] bg-[#FFC8DD] border-4 border-black p-2',
        heroCardTitle: 'absolute -bottom-3 left-3 right-3 z-10 rounded-1xl border-2 border-black bg-[#F7E96B] px-2 py-2 -rotate-2 font-comic text-3xl tracking-wide text-black shadow-[4px_4px_0_#111]'
    };


    return (
        <div className={cardPreviewLayout.cardsLayout}>
            <div onClick= {() => navigate(`/cards/${card._id}`)} className='realtive cursor-pointer w-full'>
                <figure className='relative'>
                    <img src={card.characterImage} alt="Superhero Name" style={{border: '4px solid black', borderRadius: '10px', width: '260px', height: '280px', objectFit: 'cover'}}/>

                    <h1 className={cardPreviewLayout.heroCardTitle}>{card.superheroName}</h1>
                </figure>

                <div className="card-body mt-10">
                    <button onClick={(e) => {
                        e.stopPropagation(); // stops from occuring when card is clicked on
                        handleDelete();
                        }}>
                        <img src={deleteButton} alt="" className='w-10 h-10 motion-safe:hover:animate-wiggle'></img>
                    </button>
                </div>
            </div>
        </div>
    )
};

export default CardPreview;