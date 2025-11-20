import { motion } from "framer-motion";
import { Carrusel } from "../components/Carrusel";

import { ProductosSlider } from "./CarruselProductos";

export function Home() {
    return (
        <>
            <Carrusel />
            <div className="homeContainer">
                <motion.div
                    className="homePresentacion"
                    initial={{ opacity: 0, y: 150, visibility: "hidden" }}
                    animate={{ opacity: 1, y: 0, visibility: "visible" }}
                    transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
                >
                    <h1>Apple Service</h1>
                </motion.div>

                <ProductosSlider />
            </div>
        </>
    )
}



