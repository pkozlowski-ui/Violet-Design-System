import React from 'react';
import { Card } from './Card';
import { Button } from '../Button/Button';

export default {
    title: 'Violet Design System/Components/Cards',
    component: Card,
    parameters: {
        layout: 'padded',
    },
    tags: ['autodocs'],
};

// Elevated card
export const Elevated = {
    args: {
        variant: 'elevated',
        children: (
            <>
                <h3 className="violet-title-large" style={{ marginBottom: '8px' }}>Elevated Card</h3>
                <p className="violet-body-medium">This is an elevated card with default elevation shadow.</p>
            </>
        ),
    },
};

// Filled card
export const Filled = {
    args: {
        variant: 'filled',
        children: (
            <>
                <h3 className="violet-title-large" style={{ marginBottom: '8px' }}>Filled Card</h3>
                <p className="violet-body-medium">This is a filled card with surface container background.</p>
            </>
        ),
    },
};

// Outlined card
export const Outlined = {
    args: {
        variant: 'outlined',
        children: (
            <>
                <h3 className="violet-title-large" style={{ marginBottom: '8px' }}>Outlined Card</h3>
                <p className="violet-body-medium">This is an outlined card with a border.</p>
            </>
        ),
    },
};

// All variants
export const AllVariants = () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
        <Card variant="elevated">
            <h4 className="violet-title-medium" style={{ marginBottom: '8px' }}>Elevated</h4>
            <p className="violet-body-small">Default elevation card</p>
        </Card>
        <Card variant="filled">
            <h4 className="violet-title-medium" style={{ marginBottom: '8px' }}>Filled</h4>
            <p className="violet-body-small">Surface container card</p>
        </Card>
        <Card variant="outlined">
            <h4 className="violet-title-medium" style={{ marginBottom: '8px' }}>Outlined</h4>
            <p className="violet-body-small">Border outline card</p>
        </Card>
    </div>
);

// Interactive card
export const InteractiveCard = () => (
    <Card variant="elevated" onClick={() => alert('Card clicked!')}>
        <h3 className="violet-title-large" style={{ marginBottom: '8px' }}>🎨 Design Project</h3>
        <p className="violet-body-medium" style={{ marginBottom: '16px' }}>
            Click this card to open the project. This card has hover and press states.
        </p>
        <div style={{ display: 'flex', gap: '8px' }}>
            <Button variant="filled" size="small">Open</Button>
            <Button variant="text" size="small">Share</Button>
        </div>
    </Card>
);

// Card with Media
export const MediaCard = () => (
    <Card variant="elevated" style={{ width: '360px', padding: 0, overflow: 'hidden' }}>
        <div style={{ height: '200px', width: '100%', backgroundColor: '#e0e0e0', backgroundImage: 'url(https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80)', backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
        <div style={{ padding: '16px' }}>
            <h3 className="violet-title-large" style={{ marginBottom: '8px' }}>Glass Souls' World Tour</h3>
            <p className="violet-body-medium" style={{ marginBottom: '24px' }}>
                From your recent favorites
            </p>
            <div style={{ display: 'flex', gap: '8px' }}>
                <Button variant="filled">Buy Tickets</Button>
                <Button variant="outlined">Listen</Button>
            </div>
        </div>
    </Card>
);
