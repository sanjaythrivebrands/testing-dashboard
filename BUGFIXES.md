# Bug Fixes - MongoDB ID Handling

## Issues Fixed

### 1. ❌ Project ID showing as "undefined" in URL
**Problem**: When creating a new project, clicking on it redirected to `/project/undefined`

**Root Cause**: MongoDB uses `_id` as the primary key field, but our frontend was expecting `id`

**Solution**: 
- Added normalization function in API service layer to convert `_id` → `id`
- Updated AppContext to ensure all data has `id` field
- Added fallback handling for both `id` and `_id` throughout the app

### 2. ❌ React warning: "Each child in a list should have a unique key prop"
**Problem**: Console warning about missing keys in ProjectSelection component

**Root Cause**: New projects might temporarily not have an ID when first rendered

**Solution**:
- Added fallback keys using `project._id` or index
- Ensured all map() functions have proper key props with fallbacks

## Files Modified

### Backend (No changes needed)
Backend is already working correctly - MongoDB's `_id` is standard

### Frontend Changes

1. **src/services/api.ts**
   - Added `normalizeData()` function to convert `_id` to `id`
   - Automatically normalizes all API responses

2. **src/types/index.ts**
   - Added optional `_id` field to Project and TestEntry interfaces
   - Added `createdBy` field for proper typing

3. **src/context/AppContext.tsx**
   - Updated all CRUD operations to handle both `id` and `_id`
   - Added normalization in `fetchProjects()` and `fetchIssues()`
   - Ensures all data has `id` field after API calls

4. **src/pages/ProjectSelection.tsx**
   - Added fallback key using `project.id || project._id`
   - Updated delete handler to use both ID formats

5. **src/pages/Dashboard.tsx**
   - Added ID normalization in projectsWithStats
   - Updated issue mapping to handle both ID formats
   - Added fallback keys for all lists

## How It Works Now

1. **API Response**: Backend returns data with `_id` (MongoDB standard)
   ```json
   {
     "_id": "507f1f77bcf86cd799439011",
     "projectName": "My Project"
   }
   ```

2. **Normalization**: API service converts to:
   ```json
   {
     "id": "507f1f77bcf86cd799439011",
     "_id": "507f1f77bcf86cd799439011",
     "projectName": "My Project"
   }
   ```

3. **Frontend Usage**: Can use either `project.id` or `project._id`
   ```typescript
   const projectId = project.id || project._id;
   ```

## Testing

### Test Project Creation
1. Login to the app
2. Go to Projects page
3. Click "+ Add New Project"
4. Fill in details and create
5. ✅ Click on the new project
6. ✅ Should navigate to correct URL (not /project/undefined)

### Test Console
1. Open browser DevTools console
2. Navigate through the app
3. ✅ No React key warnings should appear

## Prevention

To prevent similar issues in the future:

1. **Always normalize MongoDB data** - Use the API service layer
2. **Handle both ID formats** - Use `id || _id` pattern
3. **Add fallback keys** - Use `key={item.id || item._id || `item-${index}`}`
4. **TypeScript types** - Include both `id` and `_id?` fields

## Related Files

- `src/services/api.ts` - API normalization
- `src/context/AppContext.tsx` - State management
- `src/types/index.ts` - TypeScript definitions
- All page components - UI rendering

## Status

✅ **FIXED** - Both issues resolved
- Projects now have proper IDs
- No React key warnings
- App functioning correctly
