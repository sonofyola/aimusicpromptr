# CORS and Unauthorized Request Troubleshooting

If you're experiencing "Unauthorized request" errors, try these solutions in order:

## Quick Fixes

1. **Clear all caches and restart:**
   ```bash
   npm run reset-dev
   npm start
   ```

2. **Try different start modes:**
   ```bash
   npm run start:localhost
   # or
   npm run start:tunnel
   ```

3. **Use incognito/private browsing mode** to avoid browser extension conflicts

4. **Disable browser extensions** temporarily, especially:
   - Ad blockers
   - Privacy extensions
   - CORS-related extensions
   - Developer tools extensions

## Advanced Solutions

5. **Check your browser's developer console** for additional error details

6. **Try a different browser** (Chrome, Firefox, Safari, Edge)

7. **Check if you're behind a corporate firewall** that might be blocking requests

8. **Restart your development server completely:**
   ```bash
   # Kill all Node processes
   pkill -f node
   # Restart
   npm start
   ```

## Environment-Specific Issues

9. **If using Docker or containers:** Ensure proper port mapping and network configuration

10. **If using WSL on Windows:** Try running from Windows directly instead of WSL

11. **Network issues:** Try switching networks (WiFi to mobile hotspot, etc.)

## Last Resort

12. **Reinstall dependencies:**
    ```bash
    rm -rf node_modules
    rm package-lock.json
    npm install
    npm start
    ```

## Common Causes

- Browser extensions intercepting requests
- Corporate firewalls or proxy servers
- Cached browser data
- Metro bundler cache issues
- Network configuration problems
- Expo CLI version conflicts

If none of these solutions work, the issue might be environment-specific and may require additional debugging.