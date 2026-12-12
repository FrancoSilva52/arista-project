export default function Footer() {
    return (
        <footer id="contacto" className="mt-auto border-t border-black/10 bg-gray-50">
            <div className="mx-auto grid max-w-6xl gap-4 px-4 py-8 text-sm md:grid-cols-2">
                <div>
                    <p className="font-semibold">Contenedores marítimos</p>
                    <p className="text-gray-600">Venta de contenedores nuevos y usados.</p>
                </div>

                <div className="md:text-right">
                    <p>
                        WhatsApp: <span className="font-medium">+54 9 11 0000-0000</span>
                    </p>
                    <p className="text-gray-600">© 2026</p>
                </div>
            </div>
        </footer>
    );
}