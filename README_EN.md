# QR Attendance System

A modern, offline-first web application for managing attendance using QR codes. Built with React, TypeScript, and Tailwind CSS.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-18.x-61dafb.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178c6.svg)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.x-38bdf8.svg)

## 🌟 Features

### Core Features
- **📱 QR Code Generation**: Generate unique QR codes for each attendee with customizable validity periods
- **📸 QR Code Scanner**: Built-in camera scanner for quick attendance tracking
- **📊 Real-time Statistics**: Live attendance tracking with visual statistics and percentage calculations
- **📁 Excel Import/Export**: Import attendee lists from Excel and export attendance reports
- **🌙 Dark Mode**: Full dark mode support with smooth transitions
- **🌍 Multi-language**: Complete support for Turkish and English languages
- **💾 Offline First**: Works completely offline using IndexedDB for data storage
- **🎨 Modern UI**: Beautiful, responsive interface with smooth animations

### Advanced Features
- **Batch Operations**: Perform actions on multiple attendees at once
- **Custom Templates**: Save and reuse attendance list templates
- **PDF Reports**: Generate comprehensive PDF reports with attendance statistics
- **ZIP Export**: Download all QR codes as individual PNG files in a ZIP archive
- **Email Integration**: Quick email sharing functionality
- **Search & Filter**: Advanced search across all attendee data with status filters
- **Keyboard Shortcuts**: Efficient navigation using keyboard shortcuts
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

## 🚀 Quick Start

### Prerequisites
- Node.js 16.x or higher
- npm or yarn package manager

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/qr-attendance-system.git
cd qr-attendance-system
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npm start
```

4. **Open in your browser**
```
http://localhost:3000
```

### Build for Production

```bash
npm run build
```

The optimized production build will be created in the `build/` directory.

## 📖 User Guide

### Creating Your First Attendance List

1. **Click "Create New List"** on the dashboard
2. **Enter list details**:
   - List Name (e.g., "2024 Annual Meeting")
   - Description (optional)
   - Validity Period in days
3. **Import Excel file** with attendee information:
   - Excel file must have at least 2 rows (header + data)
   - First column is typically the name
   - All columns from Excel will be preserved
4. **Click "Create List"** to generate QR codes

### Excel File Format

Your Excel file should be structured like this:

| Name | Email | Department |
|------|-------|------------|
| John Doe | john@example.com | IT |
| Jane Smith | jane@example.com | HR |

- The first row should contain column headers
- Each subsequent row represents one attendee
- All columns will be imported and displayed in the system

### Scanning QR Codes

1. **Open an attendance list**
2. **Click "Scan QR"** in the top right
3. **Allow camera access** when prompted
4. **Hold QR code in front of camera**
5. The system will automatically:
   - Validate the QR code
   - Check expiry date
   - Mark attendee as present
   - Show success/error message

### Viewing and Downloading QR Codes

1. **Open an attendance list**
2. **Click "View QR Codes"**
3. **Search for specific attendees** using the search bar
4. **Download options**:
   - Individual QR codes (PNG)
   - All QR codes as PDF
   - All QR codes as ZIP file

### Exporting Reports

The system provides multiple export options:

1. **QR Codes PDF**: All QR codes in a single PDF document
2. **QR Codes ZIP**: Individual PNG files for each QR code
3. **Attendance Excel**: Excel file with attendance status for each person
4. **Report PDF**: Comprehensive report with statistics and attendance list

### Using Filters and Search

1. **Search Bar**: Search across all attendee information (name, email, department, etc.)
2. **Status Filters**:
   - All: Show all attendees
   - Present: Show only attendees who have checked in
   - Absent: Show only attendees who haven't checked in
3. **Clear Filters**: Reset all filters and search terms

### Batch Operations

1. **Select multiple attendees** using checkboxes
2. **Click "Batch Operation"** button
3. **Choose action**:
   - Mark as present/absent
   - Delete selected attendees
   - Export selected attendees

## Screenshots

Screenshots showcasing the main features of the application:

### Welcome Screen

The welcome screen introduces the application's features and use cases. It presents feature cards and quick start options.

![Welcome Screen](./public/screenshots/welcome-screen.png)

### Main Dashboard

Control panel for managing all attendance lists from a single location. Summary statistics and quick access buttons for each list.

![Main Dashboard](./public/screenshots/dashboard.png)

### Create List Form

Form for creating new attendance lists. Configure list name, description, and validity period settings.

![Create List Form](./public/screenshots/create-list-form.png)

### Create List - Excel Upload

Excel file upload and preview. Quickly create lists by importing participant data from Excel files.

![Create List - Excel Upload](./public/screenshots/create-list-modal.png)

### Attendee Management

Detailed attendee view with statistics cards, search and filtering, batch operations, and export options.

![Attendee Management](./public/screenshots/attendance-view.png)

## 🎨 Customization

### Changing Theme

Click the **Settings** icon (⚙️) in the top right corner:
- Toggle between Light and Dark modes
- Changes are saved automatically

### Changing Language

Click the **Settings** icon (⚙️) in the top right corner:
- Switch between English and Turkish
- All UI elements will update immediately

## 🏗️ Architecture

### Technology Stack

- **React 18**: Modern React with hooks
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **Dexie.js**: IndexedDB wrapper for offline storage
- **QRCode.react**: QR code generation
- **html5-qrcode**: Camera-based QR scanning
- **jsPDF**: PDF generation
- **ExcelJS**: Excel file processing
- **JSZip**: ZIP file creation
- **Framer Motion**: Smooth animations

### Project Structure

```
qr-attendance-system/
├── src/
│   ├── components/          # React components
│   │   ├── common/          # Reusable UI components
│   │   ├── App.tsx          # Main app component
│   │   ├── Dashboard.tsx    # Main dashboard
│   │   ├── AttendanceView.tsx   # Attendance list view
│   │   ├── QRGenerator.tsx  # QR code viewer/generator
│   │   ├── Scanner.tsx      # QR code scanner
│   │   └── ...
│   ├── contexts/            # React contexts
│   │   ├── LanguageContext.tsx  # Multi-language support
│   │   └── ThemeContext.tsx     # Dark/light theme
│   ├── services/            # Business logic
│   │   ├── database.ts      # IndexedDB operations
│   │   ├── qrService.ts     # QR code operations
│   │   ├── exportService.ts # Export functionality
│   │   └── cryptoService.ts # Encryption/hashing
│   ├── types/               # TypeScript type definitions
│   ├── utils/               # Utility functions
│   └── hooks/               # Custom React hooks
├── public/                  # Static assets
└── build/                   # Production build output
```

### Data Storage

The application uses **IndexedDB** for local data storage:

- **Lists Table**: Stores attendance lists
- **Attendees Table**: Stores attendee information
- **Templates Table**: Stores list templates (future feature)

All data is stored locally in your browser and never sent to any server.

## 🔒 Security & Privacy

- **Offline First**: All data stays on your device
- **No Cloud Storage**: No data is sent to external servers
- **Encrypted QR Codes**: QR codes contain encrypted attendee IDs
- **Expiry Validation**: QR codes automatically expire after the set period
- **No Tracking**: No analytics or tracking scripts

## 🌐 Browser Support

- ✅ Chrome/Edge (recommended)
- ✅ Firefox
- ✅ Safari
- ⚠️ Mobile browsers (camera access required for scanning)

**Note**: Camera access is required for QR code scanning functionality.

## 🐛 Troubleshooting

### Camera Not Working
- **Check browser permissions**: Ensure camera access is allowed
- **Use HTTPS**: Modern browsers require HTTPS for camera access (except localhost)
- **Try different browser**: Some browsers have better camera support

### QR Codes Not Scanning
- **Ensure good lighting**: QR codes need clear visibility
- **Hold steady**: Keep the QR code stable in front of the camera
- **Check expiry**: Expired QR codes will be rejected
- **Clean camera lens**: Ensure your device's camera is clean

### Data Not Saving
- **Check browser storage**: Ensure IndexedDB is enabled
- **Clear browser cache**: Sometimes cache corruption can cause issues
- **Try incognito mode**: Rule out extension conflicts

### Excel Import Errors
- **Check file format**: Only .xlsx files are supported
- **Verify structure**: Ensure at least 2 rows (header + data)
- **Check file size**: Very large files may take longer to process

## 📱 Mobile Usage

The application works on mobile devices with these considerations:

- **Portrait Mode**: Optimized for portrait orientation
- **Touch Gestures**: Full touch support for all interactions
- **Responsive Design**: Adapts to various screen sizes
- **Camera Scanner**: Use rear camera for better QR code scanning

## 🔄 Updates & Changelog

### Version 1.0.0 (Current)
- ✅ Initial release
- ✅ QR code generation and scanning
- ✅ Excel import/export
- ✅ Dark mode support
- ✅ Multi-language (English/Turkish)
- ✅ Offline functionality
- ✅ PDF and ZIP exports

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

### Development Workflow

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Code Style

- Use TypeScript for type safety
- Follow ESLint rules
- Use Prettier for code formatting
- Write meaningful commit messages

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- QR code generation: [qrcode.react](https://github.com/zpao/qrcode.react)
- QR code scanning: [html5-qrcode](https://github.com/mebjas/html5-qrcode)
- Icons: [Lucide React](https://lucide.dev/)
- UI Components: Custom components built with Tailwind CSS

## 📧 Support

For questions, issues, or suggestions:
- Open an issue on GitHub
- Contact the development team

---

**Made with ❤️ for easy attendance management**

