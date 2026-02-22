import Link from "next/link";
import { Icon } from "@iconify/react";

export function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-4 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 font-playfair text-2xl font-semibold tracking-tight text-stone-900">
              <Icon icon="ph:flower-lotus-duotone" className="text-rose-400" width="28" height="28" />
              Lulu Clothes
            </Link>
            <p className="mt-4 max-w-sm text-sm text-stone-500 leading-relaxed">
              Moda femenina con estilo auténtico. Descubrí prendas seleccionadas para combinar tendencia, comodidad y personalidad.
            </p>
            <div className="mt-6 flex gap-4">
              <a href="#" className="text-stone-400 hover:text-rose-500 transition-colors">
                <span className="sr-only">Instagram</span>
                <Icon icon="mdi:instagram" width="24" height="24" />
              </a>
              <a href="#" className="text-stone-400 hover:text-rose-500 transition-colors">
                <span className="sr-only">Facebook</span>
                <Icon icon="mdi:facebook" width="24" height="24" />
              </a>
              <a href="#" className="text-stone-400 hover:text-rose-500 transition-colors">
                <span className="sr-only">WhatsApp</span>
                <Icon icon="mdi:whatsapp" width="24" height="24" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-semibold text-stone-900 uppercase tracking-wider">Navegación</h3>
            <ul className="mt-4 space-y-3">
              <li>
                <Link href="/" className="text-sm text-stone-500 hover:text-rose-600 transition-colors">Inicio</Link>
              </li>
              <li>
                <Link href="/shop" className="text-sm text-stone-500 hover:text-rose-600 transition-colors">Catálogo</Link>
              </li>
              <li>
                <Link href="/cart" className="text-sm text-stone-500 hover:text-rose-600 transition-colors">Carrito</Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-stone-900 uppercase tracking-wider">Contacto</h3>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start gap-3 text-sm text-stone-500">
                <Icon icon="mdi:map-marker-outline" width="20" height="20" className="shrink-0 text-stone-400" />
                <span>Durazno, Uruguay</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-stone-500">
                <Icon icon="mdi:whatsapp" width="20" height="20" className="shrink-0 text-stone-400" />
                <span>+598 99 123 456</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-stone-500">
                <Icon icon="mdi:email-outline" width="20" height="20" className="shrink-0 text-stone-400" />
                <span>hola@luluclothes.uy</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-stone-100 pt-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-xs text-stone-400">
            &copy; {new Date().getFullYear()} Lulu Clothes. Todos los derechos reservados.
          </p>
          <div className="flex gap-4 text-xs text-stone-400">
            <Link href="#" className="hover:text-stone-900 transition-colors">Términos y condiciones</Link>
            <Link href="#" className="hover:text-stone-900 transition-colors">Privacidad</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
