import React from "react";
import { Box, Typography, Container } from "@mui/material";

export default function Guide() {
    return (
        <Container maxWidth="xl" sx={{ py: 8 }}>
            <Typography variant="h3" fontWeight={800} gutterBottom>
                Guide
            </Typography>
            <Typography variant="body1" color="text.secondary">
                Learn how to use TaskOverflow effectively. (Coming Soon)
            </Typography>
        </Container>
    );
}
