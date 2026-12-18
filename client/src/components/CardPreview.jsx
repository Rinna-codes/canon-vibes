// <CardPreview card={card} /> // So that each card data will pass through this code
import { useNavigate } from 'react-router-dom';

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
        cardsLayout: 'flex flex-col min-h-60 w-65 rounded-[10px] bg-white border-4 border-black p-2'
    };


    return (
        <div className={cardPreviewLayout.cardsLayout}>
            <div onClick= {() => navigate(`/cards/${card._id}`)} style = {{cursor : 'pointer'}}>
                <figure>
                    <img src={card.characterImage} alt="Superhero Name" style={{border: '4px solid black', borderRadius: '10px', width: '260px', height: '280px', objectFit: 'cover'}}></img>
                </figure>

                <div className="card-body">
                    <h1 className='mt-1 mb-8 font-sans text-base text-black/80'>{card.superheroName}</h1>
                    <button onClick={(e) => {
                        e.stopPropagation(); // stops from occuring when card is clicked on
                        handleDelete();
                    }}>Delete Card</button>
                </div>
            </div>
        </div>
    )
};

export default CardPreview;