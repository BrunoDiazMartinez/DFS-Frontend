import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Container,
    Typography,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Select,
    MenuItem,
    Paper,
} from "@mui/material";
import BotonComp from "../../components/botonComp/botonComp_ui";
import Swal from "sweetalert2";
import "./resumen_styles.scss";

const OPCIONES = ["Amistad", "2da cita", "Nada"];

function ResumenUI() {
    const [elecciones, setElecciones] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const data = localStorage.getItem("resumenElecciones");
        if (data) setElecciones(JSON.parse(data));
    }, []);

    const handleChange = (idx, value) => {
        const nuevas = elecciones.map((e, i) =>
            i === idx ? { ...e, eleccion: value } : e
        );
        setElecciones(nuevas);
        localStorage.setItem("resumenElecciones", JSON.stringify(nuevas));
    };

    const handleEnviar = () => {
        localStorage.removeItem("resumenElecciones");
        setElecciones([]);
        Swal.fire({
            icon: "success",
            title: "¡Gracias por participar!",
            text: "Esperamos que hayas disfrutado la experiencia 💖",
            timer: 2000,
            background: "#fff0f6",
            color: "#ff6b81",
            showConfirmButton: false,
            backdrop: `
            rgba(255,192,203,0.3)
            url("https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExY2ExcHVwMWR5c2IzOGpwbTVyMjh3cXJ2bzNoZWZ1bGFzMWQ5dTdhOSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/xTcnT2ZYSaCTdkTSmI/giphy.gif")
            center top
            repeat
            `
        }).then(() => {
            navigate("/");
        });
    };

    if (!elecciones.length) {
        return (
            <Container maxWidth="sm" sx={{ mt: 8 }}>
                <Typography variant="h5" align="center">
                    No hay elecciones para mostrar.
                </Typography>
            </Container>
        );
    }

    return (
        <section className="container__page">
            <Container maxWidth="xs">
                <Typography variant="h4" align="center" gutterBottom className="resumen-titulo">
                    Resumen de tus elecciones
                </Typography>
                <TableContainer component={Paper}>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>Persona</TableCell>
                                <TableCell>Elección</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {elecciones.map((e, idx) => (
                                <TableRow key={e.persona}>
                                    <TableCell>{e.persona}</TableCell>
                                    <TableCell>
                                        <Select
                                            value={e.eleccion}
                                            onChange={(ev) => handleChange(idx, ev.target.value)}
                                            variant="standard"
                                        >
                                            {OPCIONES.map((op) => (
                                                <MenuItem key={op} value={op}>
                                                    {op}
                                                </MenuItem>
                                            ))}
                                        </Select>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
                <div className="container__btn">
                    <BotonComp
                        variant="contained"
                        color="primary"
                        fullWidth
                        sx={{ mt: 3, fontWeight: 700 }}
                        onClick={handleEnviar}
                    >
                        Enviar
                    </BotonComp>
                </div>
            </Container>
        </section>
    );
}

export default ResumenUI;