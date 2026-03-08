const fs = require('fs');
const path = require('path');

const replacements = {
    'src/pages/Success.tsx': [
        ['// Clear cart on mount if coming from checkout     useEffect', '// Clear cart on mount if coming from checkout\n    useEffect'],
        ['// Only clear cart if there are items (prevents clearing on refresh if already empty)             if', '// Only clear cart if there are items (prevents clearing on refresh if already empty)\n            if'],
        ['// Header         doc.setFontSize', '// Header\n        doc.setFontSize'],
        ['// Order Info         doc.setFontSize', '// Order Info\n        doc.setFontSize'],
        ['// Table         const tableRows', '// Table\n        const tableRows'],
        ['// Fixed: use title instead of name             item.quantity.toString()', '// Fixed: use title instead of name\n            item.quantity.toString()'],
        ['// Total         const finalY', '// Total\n        const finalY'],
        ['// Footer         doc.setFontSize', '// Footer\n        doc.setFontSize']
    ],
    'src/pages/Shop.tsx': [
        ['// Read filters     const', '// Read filters\n    const'],
        ['// Available categories     const', '// Available categories\n    const'],
        ['// Filter products     const', '// Filter products\n    const'],
        ['// Update URL params     const', '// Update URL params\n    const'],
        ['{/* Filters Sidebar */}                 <div', '{/* Filters Sidebar */}\n                <div'],
        ['{/* Products Grid */}                 <div', '{/* Products Grid */}\n                <div']
    ],
    'src/pages/ProductDetail.tsx': [
        ['{/* Left: Image Gallery */}                 <div', '{/* Left: Image Gallery */}\n                <div'],
        ['{/* Mocking additional thumbnails */}                         {[...Array(4)]', '{/* Mocking additional thumbnails */}\n                        {[...Array(4)]'],
        ['{/* Right: Details */}                 <div', '{/* Right: Details */}\n                <div']
    ],
    'src/pages/MerchantDashboard.tsx': [
        ['// Mock Data const stats', '// Mock Data\nconst stats'],
        ['{/* Stats Row */}             <div', '{/* Stats Row */}\n            <div'],
        ['{/* Analytics Chart Placeholder */}             <div', '{/* Analytics Chart Placeholder */}\n            <div'],
        ['{/* Inventory Table Placeholder */}             <div', '{/* Inventory Table Placeholder */}\n            <div'],
        ['{/* Mock Row 1 */}                             <tr', '{/* Mock Row 1 */}\n                            <tr'],
        ['{/* Mock Row 2 */}                             <tr', '{/* Mock Row 2 */}\n                            <tr']
    ],
    'src/pages/Home.tsx': [
        ['// Mock Categories const categories', '// Mock Categories\nconst categories'],
        ['{/* Hero Section */}             <section', '{/* Hero Section */}\n            <section'],
        ['{/* Categories Section */}             <section', '{/* Categories Section */}\n            <section'],
        ['{/* Features Banner */}             <section', '{/* Features Banner */}\n            <section']
    ],
    'src/pages/Cart.tsx': [
        ['// In a real app, this would call Supabase Edge Function to create a Stripe Checkout Session         // For now, we simulate success and route to the success page to test the Invoice generation         navigate', '// In a real app, this would call Supabase Edge Function to create a Stripe Checkout Session\n        // For now, we simulate success and route to the success page to test the Invoice generation\n        navigate']
    ],
    'src/components/ChatWidget.tsx': [
        ['// Mock API Call to Edge Function (Gemini)         setTimeout', '// Mock API Call to Edge Function (Gemini)\n        setTimeout'],
        ['{/* Floating Button */}             <button', '{/* Floating Button */}\n            <button'],
        ['{/* Chat Window */}             <div', '{/* Chat Window */}\n            <div'],
        ['{/* Header */}                 <div', '{/* Header */}\n                <div'],
        ['{/* Messages */}                 <div', '{/* Messages */}\n                <div'],
        ['{/* Input */}                 <form', '{/* Input */}\n                <form']
    ]
};

for (const [file, reps] of Object.entries(replacements)) {
    const fullPath = path.join(__dirname, file);
    if (fs.existsSync(fullPath)) {
        let content = fs.readFileSync(fullPath, 'utf8');
        for (const [search, replace] of reps) {
            content = content.replace(search, replace);
        }
        fs.writeFileSync(fullPath, content);
        console.log(`Patched ${file}`);
    }
}
