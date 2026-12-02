package com.lingo.service;

import java.util.ArrayList;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class TranslateText {
    static final int MAX_CHUNK_BYTES = 450;

    private static final Pattern SENTENCE_END = Pattern.compile("(?<=[。！？!?\\n])|(?<=\\.\\s)");
    private static final Pattern NUMERIC_ENTITY = Pattern.compile("&#(x?)([0-9a-fA-F]+);");

    private TranslateText() {}

    static boolean containsJapanese(String text) {
        return text.codePoints().anyMatch(cp -> {
            Character.UnicodeScript script = Character.UnicodeScript.of(cp);
            return script == Character.UnicodeScript.HIRAGANA
                    || script == Character.UnicodeScript.KATAKANA
                    || script == Character.UnicodeScript.HAN;
        });
    }

    /** Trả về "ja-vi" hoặc "vi-ja"; chế độ auto dựa vào việc văn bản có chữ Nhật hay không. */
    static String resolveDirection(String requested, String text) {
        if ("ja-vi".equals(requested) || "vi-ja".equals(requested)) return requested;
        return containsJapanese(text) ? "ja-vi" : "vi-ja";
    }

    static int utf8Length(int codePoint) {
        if (codePoint < 0x80) return 1;
        if (codePoint < 0x800) return 2;
        if (codePoint < 0x10000) return 3;
        return 4;
    }

    static int utf8Length(String s) {
        return s.codePoints().map(TranslateText::utf8Length).sum();
    }
    /** Tách văn bản thành các đoạn ≤ MAX_CHUNK_BYTES, ưu tiên ngắt ở cuối câu. */
    static List<String> splitForMyMemory(String text) {
        List<String> chunks = new ArrayList<>();
        StringBuilder current = new StringBuilder();
        int currentBytes = 0;
        for (String sentence : SENTENCE_END.split(text)) {
            int bytes = utf8Length(sentence);
            if (bytes > MAX_CHUNK_BYTES) {
                flush(chunks, current);
                currentBytes = 0;
                hardSplit(sentence, chunks);
                continue;
            }
            if (currentBytes + bytes > MAX_CHUNK_BYTES) {
                flush(chunks, current);
                currentBytes = 0;
            }
            current.append(sentence);
            currentBytes += bytes;
        }
        flush(chunks, current);
        return chunks;
    }

    private static void flush(List<String> chunks, StringBuilder current) {
        String piece = current.toString().trim();
        if (!piece.isEmpty()) chunks.add(piece);
        current.setLength(0);
    }

    private static void hardSplit(String sentence, List<String> chunks) {
        StringBuilder piece = new StringBuilder();
        int pieceBytes = 0;
        for (int i = 0; i < sentence.length(); ) {
            int cp = sentence.codePointAt(i);
            int len = utf8Length(cp);
            if (pieceBytes + len > MAX_CHUNK_BYTES) flushAndReset(chunks, piece);
            if (piece.length() == 0) pieceBytes = 0;
            piece.appendCodePoint(cp);
            pieceBytes += len;
            i += Character.charCount(cp);
        }
        flush(chunks, piece);
    }

    private static void flushAndReset(List<String> chunks, StringBuilder piece) {
        flush(chunks, piece);
    }

    /** Ghép các đoạn đã dịch: tiếng Nhật không cần dấu cách, tiếng Việt thì cần. */
    static String join(List<String> parts, boolean japaneseOutput) {
        return String.join(japaneseOutput ? "" : " ", parts);
    }

    /** MyMemory đôi khi trả về ký tự HTML như &#39; hoặc &quot;. */
    static String unescapeHtml(String s) {
        Matcher m = NUMERIC_ENTITY.matcher(s);
        StringBuilder sb = new StringBuilder();
        while (m.find()) {
            String replacement;
            try {
                int cp = Integer.parseInt(m.group(2), m.group(1).isEmpty() ? 10 : 16);
                replacement = Character.isValidCodePoint(cp) ? new String(Character.toChars(cp)) : m.group();
            } catch (NumberFormatException e) {
                replacement = m.group();
            }
            m.appendReplacement(sb, Matcher.quoteReplacement(replacement));
        }
        m.appendTail(sb);
        return sb.toString()
                .replace("&quot;", "\"").replace("&apos;", "'")
                .replace("&lt;", "<").replace("&gt;", ">").replace("&amp;", "&");
    }
}
