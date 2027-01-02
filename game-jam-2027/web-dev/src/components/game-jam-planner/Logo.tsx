export default function Logo({ type }: { type: 'light' | 'dark' }) {
    const img = type == 'light' ? '/game-jam-logo-light.png' : '/game-jam-logo-dark.png';

    return (
        <>
            <img className='w-[120px] h-auto' src={img} alt='Open Game Jam Logo'></img>
        </>
    );
}
