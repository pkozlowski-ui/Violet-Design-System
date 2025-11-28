import React from 'react';
import { LinearProgress, CircularProgress } from './Progress';

export default {
    title: 'Violet Design System/Components/Progress indicators',
    tags: ['autodocs'],
};

export const LinearIndeterminate = () => (
    <div style={{ width: '300px' }}>
        <LinearProgress variant="indeterminate" />
    </div>
);

export const LinearDeterminate = () => (
    <div style={{ width: '300px' }}>
        <LinearProgress variant="determinate" value={75} />
    </div>
);

export const CircularIndeterminate = () => (
    <CircularProgress variant="indeterminate" />
);

export const CircularDeterminate = () => (
    <CircularProgress variant="determinate" value={75} />
);

export const AllVariants = () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '40px', padding: '24px' }}>
        <div>
            <h3 style={{ marginBottom: '16px' }}>Linear Progress</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ width: '300px' }}>
                    <p style={{ marginBottom: '8px', fontSize: '14px' }}>Indeterminate</p>
                    <LinearProgress variant="indeterminate" />
                </div>
                <div style={{ width: '300px' }}>
                    <p style={{ marginBottom: '8px', fontSize: '14px' }}>Determinate (75%)</p>
                    <LinearProgress variant="determinate" value={75} />
                </div>
            </div>
        </div>

        <div>
            <h3 style={{ marginBottom: '16px' }}>Circular Progress</h3>
            <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
                <div style={{ textAlign: 'center' }}>
                    <CircularProgress variant="indeterminate" />
                    <p style={{ marginTop: '8px', fontSize: '12px' }}>Indeterminate</p>
                </div>
                <div style={{ textAlign: 'center' }}>
                    <CircularProgress variant="determinate" value={75} />
                    <p style={{ marginTop: '8px', fontSize: '12px' }}>Determinate</p>
                </div>
                <div style={{ textAlign: 'center' }}>
                    <CircularProgress variant="determinate" value={50} size={32} />
                    <p style={{ marginTop: '8px', fontSize: '12px' }}>Small</p>
                </div>
            </div>
        </div>
    </div>
);
