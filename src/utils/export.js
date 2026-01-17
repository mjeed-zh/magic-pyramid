// Assumes htmlToImage and jspdf are loaded globally via script tags
window.downloadPyramid = async (elementRef, format) => {
    if (!elementRef.current) return;

    const htmlToImage = window.htmlToImage;
    if (!htmlToImage) {
        alert("Export library not loaded.");
        return;
    }

    const { jsPDF } = window.jspdf ? window.jspdf : { jsPDF: undefined };

    // Show hidden export elements briefly
    const exportElements = elementRef.current.querySelectorAll('.export-only-visible');
    exportElements.forEach(el => el.classList.remove('hidden'));

    // Add specific export styling wrapper
    const container = elementRef.current;
    const originalStyle = container.style.cssText;
    container.classList.add('export-container');

    try {
        const timestamp = new Date().toISOString().split('T')[0];
        const fileName = `magic-pyramid-${timestamp}`;

        const filter = (node) => {
            const exclusionClasses = ['remove-btn', 'selector-ui'];
            return !exclusionClasses.some(classname => node.classList && node.classList.contains && node.classList.contains(classname));
        };

        const config = {
            quality: 1.0,
            backgroundColor: '#020617',
            filter: filter,
            skipAutoScale: true,
            cacheBust: true,
            skipFonts: true, // Skip font embedding to avoid SecurityError with remote fonts
            useCORS: true,   // Try to use CORS for images
            preferredFontFormat: 'woff2',
            fontEmbedCSS: '', // Disable font embedding
        };

        if (format === 'png') {
            const dataUrl = await htmlToImage.toPng(container, config);
            const link = document.createElement('a');
            link.download = `${fileName}.png`;
            link.href = dataUrl;
            link.click();
        }
        else if (format === 'svg') {
            const dataUrl = await htmlToImage.toSvg(container, config);
            const link = document.createElement('a');
            link.download = `${fileName}.svg`;
            link.href = dataUrl;
            link.click();
        }
    } catch (err) {
        console.error('Export failed', err);
        alert('Export failed. Note: Some browser privacy settings block image generation for cross-origin images. Try using a verified browser scenario.');
    } finally {
        // Cleanup
        exportElements.forEach(el => el.classList.add('hidden'));
        container.classList.remove('export-container');
        container.style.cssText = originalStyle;
    }
};
