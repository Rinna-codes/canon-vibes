const speechBubbleStyles = {
    sizeAndColor: 'relative inline-block',
    bubble: 'relative overflow-hidden rounded-[55%_45%_50%_50%/60%_60%_40%_40%] border-4 border-black bg-[#CDB4DB] shadow-[4px_4px_0px_#000] motion-safe:hover:shadow-[6px_6px_0_#120]',
    textLayer: 'relative z-10',
    tailBlack: 'absolute -bottom-2 left-10 h-6 w-6 rotate-65 rounded-br-md border-b-4 border-r-5 border-t-30 border-t-[#CDB4DB]'
}

function SpeechBubble({ children, padding = 'px-6 py-6' }) {
    return (
        <div className={speechBubbleStyles.sizeAndColor}>
            
            <div className={`${speechBubbleStyles.bubble} ${padding}`}>
                <div className={speechBubbleStyles.textLayer}>{children}</div>
            </div>

            <div className={speechBubbleStyles.tailBlack}/>
        </div>
    );
}

export default SpeechBubble;