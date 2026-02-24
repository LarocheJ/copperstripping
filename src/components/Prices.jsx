import copperCablesImg from '../assets/copper-cables.webp'

export default function Prices() {
    return (
        <section className="prices section section--grey" id="pricing">
            <div className="container">
                
                <div className="split-section">
                    <div className="split-section__content">
                        <h2 className="prices__title section-title">Our Prices</h2>
                        <p className="prices__description">Our pricing is based on the type of copper wire and the amount of insulation or plastic coating it contains. We offer competitive rates and fair, transparent pricing based on current market conditions.</p>
                        <p>Please <a href="#contact">contact us</a> for pricing details.</p>
                    </div>
                    <div className="split-section__image">
                        <img src={copperCablesImg} alt="Various copper cables that had the ends trimmed" className="prices__image" />
                    </div>
                </div>
            </div>
        </section>
    );
}