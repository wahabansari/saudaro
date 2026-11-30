'use client';

import { useId } from 'react';
import { EditorContent, useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Link from '@tiptap/extension-link';
import Placeholder from '@tiptap/extension-placeholder';
import clsx from 'clsx';

type Props = {
  label: string;
  value: string;
  onChange: (html: string) => void;
  hint?: string;
  error?: string;
  placeholder?: string;
};

/**
 * Rich-text description. It produces a small set of formatting (headings, bold, italic, lists, quotes, links) and
 * nothing else; the catalog service sanitises the HTML again before it is stored, so this is a convenience for the
 * seller and not a security boundary.
 */
export function RichTextEditor({ label, value, onChange, hint, error, placeholder }: Props) {
  const id = useId();
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({ heading: { levels: [2, 3] }, codeBlock: false, code: false, horizontalRule: false, strike: false }),
      Link.configure({ openOnClick: false, autolink: true, protocols: ['http', 'https', 'mailto'], HTMLAttributes: { rel: 'noopener noreferrer nofollow', target: '_blank' } }),
      Placeholder.configure({ placeholder: placeholder ?? 'Describe the product: grade, specification, packing, how it is produced.' }),
    ],
    content: value,
    editorProps: { attributes: { id, class: 'sa-rte__content', 'aria-label': label, role: 'textbox', 'aria-multiline': 'true' } },
    onUpdate: ({ editor: current }) => onChange(current.isEmpty ? '' : current.getHTML()),
  });

  const tool = (name: string, text: string, active: boolean, run: () => void, aria: string) => (
    <button key={name} type="button" className={clsx('sa-rte__tool', active && 'is-active')} aria-pressed={active} aria-label={aria} title={aria} onClick={run} disabled={!editor}>
      {text}
    </button>
  );

  const setLink = () => {
    if (!editor) return;
    const previous = editor.getAttributes('link').href as string | undefined;
    const url = window.prompt('Link address (https://…)', previous ?? 'https://');
    if (url === null) return;
    if (url.trim() === '') {
      editor.chain().focus().extendMarkRange('link').unsetLink().run();
      return;
    }
    editor.chain().focus().extendMarkRange('link').setLink({ href: url.trim() }).run();
  };

  return (
    <div className="sa-field">
      <label className="sa-label" htmlFor={id}>{label}</label>
      <div className={clsx('sa-rte', error && 'sa-rte--error')}>
        <div className="sa-rte__bar" role="toolbar" aria-label="Formatting">
          {tool('h2', 'H2', !!editor?.isActive('heading', { level: 2 }), () => editor?.chain().focus().toggleHeading({ level: 2 }).run(), 'Heading')}
          {tool('h3', 'H3', !!editor?.isActive('heading', { level: 3 }), () => editor?.chain().focus().toggleHeading({ level: 3 }).run(), 'Sub-heading')}
          {tool('b', 'B', !!editor?.isActive('bold'), () => editor?.chain().focus().toggleBold().run(), 'Bold')}
          {tool('i', 'I', !!editor?.isActive('italic'), () => editor?.chain().focus().toggleItalic().run(), 'Italic')}
          {tool('ul', '• List', !!editor?.isActive('bulletList'), () => editor?.chain().focus().toggleBulletList().run(), 'Bulleted list')}
          {tool('ol', '1. List', !!editor?.isActive('orderedList'), () => editor?.chain().focus().toggleOrderedList().run(), 'Numbered list')}
          {tool('q', 'Quote', !!editor?.isActive('blockquote'), () => editor?.chain().focus().toggleBlockquote().run(), 'Quote')}
          {tool('a', 'Link', !!editor?.isActive('link'), setLink, 'Link')}
          {tool('undo', 'Undo', false, () => editor?.chain().focus().undo().run(), 'Undo')}
          {tool('redo', 'Redo', false, () => editor?.chain().focus().redo().run(), 'Redo')}
        </div>
        <EditorContent editor={editor} />
      </div>
      {error ? <span className="sa-error" role="alert">{error}</span> : hint ? <span className="sa-hint">{hint}</span> : null}
    </div>
  );
}
