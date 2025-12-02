# Frontend-Backend Integration Testing Checklist

## 🚀 Quick Start
1. Frontend is running on: `http://localhost:5173` (or check terminal)
2. Backend APIs:
   - Chat API: `https://api.vidar-ai.com`
   - Trading API: `https://vidar-ai.com`

## ✅ Testing Checklist

### 1. Dashboard Page (`/`)
- [ ] Page loads without errors
- [ ] Health Status component shows system status
- [ ] Scheduler Control component displays correctly
- [ ] Trade Manager component is visible
- [ ] Recent Signals are loading and displaying
- [ ] Refresh button works
- [ ] Real-time updates (check every 5 seconds for health, 30 seconds for signals)

### 2. Chat/IA Page (`/ia`)
- [ ] Page loads with initial messages
- [ ] Health check indicator shows connection status
- [ ] Can send messages to AI
- [ ] File upload works (PDF, images)
- [ ] Auto Trade button works
- [ ] Trade Preview button works
- [ ] Quick action buttons work
- [ ] Error messages display properly if backend is down

### 3. MetaTrade Page (`/metatrade`)
- [ ] Page loads correctly
- [ ] Can enter MT5 connection details
- [ ] Auto Trade toggle works
- [ ] "Run Cycle" button works
- [ ] "Signaux" button fetches historical signals
- [ ] Signals display correctly
- [ ] Error handling works

### 4. Strategy Page (`/strategy`)
- [ ] Page loads correctly
- [ ] Current strategy status displays
- [ ] Can create new strategy with natural language
- [ ] Example strategies can be clicked to fill form
- [ ] "Save Strategy" button works
- [ ] "View Full Strategy" button works
- [ ] "Disable Strategy" button works
- [ ] Success/error messages display correctly

### 5. API Endpoints Testing

#### Chat API (`api.vidar-ai.com`)
- [ ] `GET /health` - Returns simple health status
- [ ] `POST /chat` - Chat with AI works
- [ ] `POST /chat/mixed` - Chat with file context works
- [ ] `POST /auto-trade` - Auto trading executes
- [ ] `POST /trade/preview` - Trade preview works
- [ ] `POST /context/learn_paths` - File upload works

#### Trading API (`vidar-ai.com`)
- [ ] `GET /health` - Returns detailed health status
- [ ] `POST /run-cycle` - Trading cycle executes
- [ ] `GET /signals` - Signals are fetched correctly
- [ ] `POST /strategy/save` - Strategy saves successfully
- [ ] `POST /strategy/disable` - Strategy disables
- [ ] `GET /strategy/status` - Strategy status loads
- [ ] `GET /strategy/load` - Full strategy loads
- [ ] `POST /scheduler/start` - Scheduler starts
- [ ] `POST /scheduler/stop` - Scheduler stops
- [ ] `GET /scheduler/status` - Scheduler status loads
- [ ] `POST /trades/manage` - Trade management executes

### 6. Error Handling
- [ ] Network errors display user-friendly messages
- [ ] API errors show proper error details
- [ ] Timeout errors are handled gracefully
- [ ] CORS errors (if any) are visible in console

### 7. UI/UX
- [ ] All pages are responsive (mobile/desktop)
- [ ] Loading states show properly
- [ ] Success messages display correctly
- [ ] Error messages are clear and actionable
- [ ] Navigation between pages works smoothly
- [ ] Sidebar navigation works correctly

## 🐛 Common Issues to Check

1. **CORS Errors**: Check browser console for CORS issues
2. **Network Errors**: Verify backend URLs are correct
3. **Timeout Issues**: Check if backend is responding slowly
4. **Authentication**: Verify no auth is needed (as per docs)
5. **Response Format**: Check if backend responses match expected format

## 📝 Testing Notes

### Browser Console
- Open DevTools (F12)
- Check Console tab for errors
- Check Network tab for API calls
- Verify all API calls return 200 status

### Network Tab Checks
1. Filter by "Fetch/XHR"
2. Check each API call:
   - Request URL is correct
   - Request method is correct
   - Request body (if POST) is correct
   - Response status is 200
   - Response data matches expected format

## 🎯 Priority Tests

### High Priority (Must Work)
1. Health checks (both APIs)
2. Chat functionality
3. Trading cycle execution
4. Signals fetching
5. Strategy management

### Medium Priority
1. File uploads
2. Auto trading
3. Trade preview
4. Scheduler control
5. Trade management

### Low Priority (Nice to Have)
1. Real-time updates
2. Advanced error handling
3. UI polish

## 🔧 Debug Commands

```bash
# Check if frontend is running
curl http://localhost:5173

# Test Chat API health
curl https://api.vidar-ai.com/health

# Test Trading API health
curl https://vidar-ai.com/health
```

## 📊 Expected Results

- All API calls should return 200 status
- Error responses should show `{"detail": "..."}` format
- UI should update based on API responses
- No console errors (except expected network errors if backend is down)

