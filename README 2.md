# Fix my FIX - FIX Message Generator for Avaloq

A modern web application for creating and editing FIX messages to be inserted in Avaloq.

## Features

- **Parse FIX Messages**: Input and decode FIX messages from SmartClient
- **Generate Execution Reports**: Create Exec Reports (A, 0, F) with one click
- **Edit Tags**: Modify FIX tags with visual indicators
- **Cancel/Reject Orders**: Generate cancellation and rejection messages
- **Custom Delimiters**: Configure input and output delimiters via ASCII codes
- **Modern UI**: Clean, responsive design with improved usability

## Improvements Made

### Design & UI
- ✅ Modern, gradient-based color scheme
- ✅ Responsive layout that works on all screen sizes
- ✅ Improved visual hierarchy and spacing
- ✅ Better button styling with hover effects
- ✅ Color-coded tag fields (pink for required edits, green for timestamps)
- ✅ Professional modal for help/instructions
- ✅ Smooth animations and transitions

### Code Organization
- ✅ Separated HTML, CSS, and JavaScript into individual files
- ✅ Modern JavaScript with object-oriented structure
- ✅ Better code comments and organization
- ✅ Improved maintainability

### Usability
- ✅ Better visual feedback (success/error messages)
- ✅ Improved form validation
- ✅ Keyboard shortcuts (ESC to close modal)
- ✅ Auto-select input on focus
- ✅ Better error handling
- ✅ Clearer instructions and help text

### Accessibility
- ✅ Semantic HTML elements
- ✅ ARIA labels and roles
- ✅ Keyboard navigation support
- ✅ Better form labels and descriptions
- ✅ Screen reader friendly

## File Structure

```
fixmyfix/
├── index.html          # Main HTML file (refactored)
├── styles.css          # Modern CSS styles
├── app.js              # JavaScript application logic
├── Fix my FIX.html     # Original file (kept for reference)
└── README.md           # This file
```

## Usage

1. Open `index.html` in a web browser
2. Paste your FIX message in the input area
3. Click **Read** to parse the message
4. Use the Exec Report buttons to generate messages:
   - **Ex Rep (A)**: Generate execution report type A
   - **Ex Rep (0)**: Generate execution report type 0
   - **Ex Rep (F)**: Generate execution report type F
   - **All in 1**: Generate all three reports at once
5. Edit any tag values (pink fields should be updated)
6. Click **Update** to refresh the FIX message
7. Click **Copy** to copy the generated message

## Configuration

### Delimiters
- **Delimiter Code IN**: ASCII code for input delimiter (default: 46 = '.')
- **Delimiter Code OUT**: ASCII code for output delimiter (default: 10 = newline)

You can also specify the input delimiter via URL parameter:
```
index.html?del=46
```

## Tag Indicators

- **Blue/Header tags**: Header fields (read-only style)
- **Pink fields**: Fields that should be edited with actual values
- **Green fields**: Timestamp fields (auto-refreshed on update)

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Version History

- **v1.3.00**: Added value d+1 for tag 64 Value Date
- **v1.2.00**: Added button to generate all 3 messages in one click
- **v1.1.00**: Timestamps generated in UTC
- **v1.0.41**: Tag 448 Definition Party ID
- **v1.0.40**: Tags 64 Definition Value Date, 75 Definition Trade Date
- **v1.0.39**: Tag 432 Definition Expiration Date & 126 Time
- **v1.0.38**: Tag 44 Definition Limit Price
- **v1.0.37**: Removed 103 (Rejection Reason) from all FIX except Reject
- **v1.0.36**: Select Input Fix message by default
- **v1.0.30**: Tag 30 Market from 207 initial

## License

This application is for internal use with Avaloq systems.
