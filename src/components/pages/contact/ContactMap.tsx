import React from 'react'

export default function ContactMap() {
    return (
        <section className="w-full h-96 md:h-[500px] bg-muted border-t border-border overflow-hidden">
            <iframe
                title="Google Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.2610272247557!2d106.688672!3d10.791309000000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x317528cd67ad2033%3A0x4596d55565e4220e!2zQ8OUTkcgVFkgVE5ISCBUSMavxqBORyBN4bqgSSBL4bq-VCBO4buQSSBUSMOUTkcgTUlOSA!5e0!3m2!1svi!2s!4v1768902832947!5m2!1svi!2s"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
            />
        </section>
    )
}
