# AI Development Record

AI Tool: ChatGPT

## Example 1: Avatar Component

### Prompt
كيف ممكن نحسن الـ Avatar Component بحيث يعرض الصور
الشخصية وصور الجروبات والقنوات باستخدام صور محلية،
بدون إضافة شاشات جديدة؟

### AI Output
- Generated fictional profile pictures.
- Added group and channel images.
- Connected images to users through their IDs.
- Improved the reusable Avatar component.

### Code Example
```js
const source = photoUri ? { uri: photoUri } : photos[id] ||
  (type === 'group' ? groupPhoto :
   type === 'channel' ? channelPhoto : null);
```

### Result
Profile pictures are displayed across multiple screens
using the same reusable component.

## Example 2: Fixing Chat Messages

### Prompt
الرسائل بتظهر في قائمة المحادثات من برا،
لكن لما أفتح المحادثة ما بلاقي الرسائل.
شو سبب المشكلة وكيف ممكن نصلحها؟

### AI Output
The issue was related to the chat background layout.
ChatGPT suggested replacing the removed property
with the supported property.

Before:
```js
StyleSheet.absoluteFillObject
```

After:
```js
StyleSheet.absoluteFill
```

### Result
Chat messages became visible inside conversations
without changing the application design.

