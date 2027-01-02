import Logo from '@/components/Logo';

export default function Footer() {
    return (
        <>
            <footer className='mt-auto bg-primary px-10 py-8 flex justify-between gap-5' role='contentinfo'>
                <div>
                    <Logo type='light'></Logo>
                </div>
                <div className='text-dark text-center m-auto h-auto'>
                    <p>
                        <a className='underline' href='https://game-jam.open-ost.ch/'>
                            game-jam.open-ost.ch
                        </a>
                    </p>
                </div>
                <div className='text-dark!'></div>
            </footer>
        </>
    );
}
