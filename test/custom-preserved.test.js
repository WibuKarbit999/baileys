import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
    CHAT_WALLPAPER_MEDIA_TYPE,
    MEDIA_HKDF_KEY_MAPPING,
    MEDIA_PATH_MAP,
    SOLID_WALLPAPER_PALETTE,
    buildChatThemeSetting,
    extractChatThemeSetting,
    makeChatThemeHelpers,
    useNodeSqliteAuthState
} from '../src/index.js';

test('useNodeSqliteAuthState persists creds, signal keys, and multiple sessions in-memory', async () => {
    const authA = await useNodeSqliteAuthState({ dbPath: ':memory:', session: 'session-a' });
    try {
        assert.ok(authA.state.creds);
        authA.state.creds.me = { id: '12345@s.whatsapp.net', name: 'Alice' };
        await authA.saveCreds();

        await authA.state.keys.set({
            'pre-key': {
                '1': { public: Buffer.from([1, 2, 3]), private: Buffer.from([4, 5, 6]) }
            }
        });
        const loaded = await authA.state.keys.get('pre-key', ['1']);
        assert.ok(loaded['1']);
        assert.deepEqual(Buffer.from(loaded['1'].public), Buffer.from([1, 2, 3]));

        const sessions = await authA.listSessions();
        assert.ok(sessions.includes('session-a'));

        await authA.clearAuth();
        const afterClear = await authA.state.keys.get('pre-key', ['1']);
        assert.equal(afterClear['1'], undefined);
    }
    finally {
        await authA.close();
    }
});

test('chat-theme helpers, presets, and media mappings remain intact', async () => {
    assert.equal(CHAT_WALLPAPER_MEDIA_TYPE, 'chat-wallpaper-image');
    assert.equal(MEDIA_PATH_MAP['chat-wallpaper-image'], '/mms/chat-wallpaper-image');
    assert.equal(MEDIA_HKDF_KEY_MAPPING['chat-wallpaper-image'], 'Chat Wallpaper');

    const setting = buildChatThemeSetting({
        colorSchemeId: 'WhatsApp-Green',
        wallpaper: {
            type: 'solidColor',
            preset: SOLID_WALLPAPER_PALETTE[0].name
        }
    });
    assert.equal(setting.colorSchemeId, 'WhatsApp-Green');
    assert.ok(setting.solidColor);

    const extracted = extractChatThemeSetting(setting);
    assert.ok(extracted);
    assert.equal(extracted.colorSchemeId, 'WhatsApp-Green');
    assert.equal(extracted.wallpaperType, 'solidColor');

    const sent = [];
    const helpers = makeChatThemeHelpers({
        relayMessage: async (jid, message, opts) => {
            sent.push({ jid, message, opts });
            return 'TEST_MSG_ID';
        },
        generateMessageIDV2: () => 'TEST_MSG_ID'
    });
    const res = await helpers.setChatTheme('12345@s.whatsapp.net', { colorSchemeId: 'Pearl-Indigo' });
    assert.equal(res.messageId, 'TEST_MSG_ID');
    assert.equal(sent.length, 1);
    assert.equal(sent[0].message.protocolMessage.chatThemeSetting.colorSchemeId, 'Pearl-Indigo');
});
