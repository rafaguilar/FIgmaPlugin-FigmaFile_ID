# Google Sheets Component Generator - Figma Plugin (FIXED VERSION)

🔧 **This is the compatibility-fixed version** that resolves JavaScript syntax errors in Figma's plugin environment.

## ❌ What was fixed:
- **Try-catch syntax**: Changed from `} catch {` to `} catch (error) {` 
- **Arrow functions**: Replaced with regular function declarations
- **Template literals**: Replaced with string concatenation for compatibility
- **Modern array methods**: Used explicit function syntax instead of arrow functions

## 🎯 What it does

1. **Reads your Google Sheet** with campaign/component data
2. **Creates new Figma pages** (one per row) with names based on columns B+C+D+E
3. **Copies selected components** marked with "x" in columns F-M
4. **Organizes components** automatically in the new pages

## 📋 Quick Setup

### 1. Google Sheets API Setup
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable the Google Sheets API
4. Create credentials (API Key)
5. Restrict the API key to Google Sheets API only

### 2. Google Sheet Configuration
- Make sure your sheet is publicly readable
- Your sheet should have the structure shown in your example
- Columns A-E: Account, Trigger, Key message, Dates, Email
- Columns F-M: Component flags (mark with "x")

### 3. Figma Component Setup
You need to prepare your components:
- **Option A (Recommended)**: Publish components to a library and get component keys
- **Option B**: Keep components in separate files and get file IDs

## 🛠️ Installation

1. **Download Plugin Files**: Extract this zip file
2. **Configure Components**: Edit `config.js` with your component keys/file IDs
3. **Update CONFIG in code.js**: Add your component keys to the COMPONENT_LIBRARY_KEYS object
4. **Install in Figma**: 
   - Open Figma Desktop App
   - Go to Plugins → Development → New Plugin
   - Choose "Link existing plugin"
   - Select your `manifest.json` file

## ⚙️ Critical Configuration

Before using the plugin, you MUST update the `CONFIG` object in `code.js`:

```javascript
const CONFIG = {
  // Add your actual component keys here:
  COMPONENT_LIBRARY_KEYS: {
    'Push': 'YOUR_ACTUAL_COMPONENT_KEY_HERE',
    'Ring (En Route, On Trip)': 'YOUR_ACTUAL_COMPONENT_KEY_HERE',
    'Ring (Message Hub)': 'YOUR_ACTUAL_COMPONENT_KEY_HERE',
    'Uber Interstitial': 'YOUR_ACTUAL_COMPONENT_KEY_HERE',
    'Landing page': 'YOUR_ACTUAL_COMPONENT_KEY_HERE',
    'Meta (TBC)': 'YOUR_ACTUAL_COMPONENT_KEY_HERE',
    'YouTube (TBC)': 'YOUR_ACTUAL_COMPONENT_KEY_HERE',
    'Comments': 'YOUR_ACTUAL_COMPONENT_KEY_HERE'
  }
};
```

**To get component keys:**
1. Right-click on each published component in Figma
2. Choose "Copy/Paste as" → "Copy link"
3. Extract the key from the URL

## 🚀 Usage

1. Open the plugin in Figma
2. Enter your Google Sheets API key
3. Enter your spreadsheet ID (from the URL)
4. Click "Test Connection" to verify
5. Click "Generate Figma Files"
6. Wait for processing - new pages will be created

## 📊 Expected Sheet Structure

```
| A        | B         | C           | D        | E     | F    | G    | H    | ... |
|----------|-----------|-------------|----------|-------|------|------|------|-----|
| Account  | Trigger   | Key message | Dates    | Email | Push | Ring | Hub  | ... |
| Non Wait | Announce  | Join the... | TBC May  | x     | x    | x    | x    | ... |
| Unlinked | Remind    | Don't for...| Live 2   |       | x    |      | x    | ... |
```

## 🐛 Troubleshooting

### ❌ "API key invalid"
- Verify your API key is correct in Google Cloud Console
- Check that Google Sheets API is enabled

### ❌ "Spreadsheet not found"
- Check spreadsheet ID is correct (from the URL)
- Verify sheet is publicly readable

### ❌ "Components not copying"
- **Most Common**: Component keys not configured in CONFIG object
- Verify component keys are correct
- Check if components are published to library

### ❌ "Plugin not loading"
- Check browser console for errors (F12)
- Verify all files are present
- Make sure you're using Figma Desktop App (not web)

## 📝 File Naming Logic

Files are named by concatenating columns B, C, D, E:
- Empty cells are ignored
- "x" values are ignored  
- Each part is limited to 50 characters
- Parts are joined with " - "

Example: `"Announce - Join the waitlist - TBC May"`

## 🔄 Next Steps

1. **Test with sample data** first (2-3 rows)
2. **Configure your component keys** in the CONFIG object
3. **Scale up to full dataset** (your 16 rows)

## 📚 Resources

- [Figma Plugin API Documentation](https://www.figma.com/plugin-docs/)
- [Google Sheets API Documentation](https://developers.google.com/sheets/api)
- [Setup Guide](./SETUP_GUIDE.md) for detailed instructions

---

**⚠️ Important:** Make sure to configure your component keys in the CONFIG object before using the plugin!

