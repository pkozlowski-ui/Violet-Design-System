import React, { useState } from 'react';
import { TopAppBar } from '../components/TopAppBar/TopAppBar';
import { NavigationBar } from '../components/NavigationBar/NavigationBar';
import { NavigationBarItem } from '../components/NavigationBar/NavigationBar';
import { Card } from '../components/Card/Card';
import { Button } from '../components/Button/Button';
import { FAB } from '../components/FAB/FAB';
import { Chip } from '../components/Chip/Chip';

export default {
    title: 'Violet Design System/Examples/Mobile App Layout',
    parameters: {
        layout: 'fullscreen',
    },
};

export const MobileLayout = () => {
    const [selectedTab, setSelectedTab] = useState(0);

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            height: '100vh',
            maxWidth: '480px',
            margin: '0 auto',
            position: 'relative',
            backgroundColor: 'var(--md-sys-color-surface)',
        }}>
            {/* Top App Bar */}
            <TopAppBar
                title="Violet App"
                leadingIcon="menu"
                trailingIcons={['search', 'more_vert']}
            />

            {/* Main Content */}
            <div style={{
                flex: 1,
                overflowY: 'auto',
                padding: '16px',
                paddingBottom: '96px' // Space for navigation bar
            }}>
                <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
                    <Chip label="All" type="filter" selected />
                    <Chip label="Photos" type="filter" icon="photo" />
                    <Chip label="Videos" type="filter" icon="videocam" />
                </div>

                {[1, 2, 3, 4].map((i) => (
                    <Card key={i} variant="elevated" style={{ marginBottom: '16px' }}>
                        <h3 style={{ margin: '0 0 8px 0' }}>Card Title {i}</h3>
                        <p style={{ margin: '0 0 16px 0', color: 'var(--md-sys-color-on-surface-variant)' }}>
                            This is a sample card with some content to demonstrate the layout.
                        </p>
                        <div style={{ display: 'flex', gap: '8px' }}>
                            <Button variant="text">Action 1</Button>
                            <Button variant="text">Action 2</Button>
                        </div>
                    </Card>
                ))}
            </div>

            {/* FAB */}
            <div style={{ position: 'fixed', bottom: '96px', right: '16px' }}>
                <FAB icon="add" variant="primary" />
            </div>

            {/* Bottom Navigation */}
            <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, maxWidth: '480px', margin: '0 auto' }}>
                <NavigationBar>
                    <NavigationBarItem
                        icon="home"
                        label="Home"
                        selected={selectedTab === 0}
                        onClick={() => setSelectedTab(0)}
                    />
                    <NavigationBarItem
                        icon="explore"
                        label="Explore"
                        selected={selectedTab === 1}
                        onClick={() => setSelectedTab(1)}
                    />
                    <NavigationBarItem
                        icon="favorite"
                        label="Favorites"
                        selected={selectedTab === 2}
                        badge={5}
                        onClick={() => setSelectedTab(2)}
                    />
                    <NavigationBarItem
                        icon="person"
                        label="Profile"
                        selected={selectedTab === 3}
                        onClick={() => setSelectedTab(3)}
                    />
                </NavigationBar>
            </div>
        </div>
    );
};
