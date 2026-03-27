import React from "react";
import { Box, Typography, Container } from "@mui/material";

export default function Solutions() {
    return (
        <Container maxWidth="xl" sx={{ py: 8 }}>
            <Typography variant="h3" fontWeight={800} gutterBottom>
                Solutions
            </Typography>
            <Typography variant="body1" color="text.secondary">
                Explore scientific and academic workflow solutions. (Coming Soon)
            </Typography>
        </Container>
    );
}
