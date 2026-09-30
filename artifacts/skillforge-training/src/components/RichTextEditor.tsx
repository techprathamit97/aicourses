import { useRef, useEffect, useCallback, type FC } from 'react';
import {
  Bold, Italic, Underline, Link as LinkIcon, List,
  ListOrdered, Heading2, Quote, Minus, AlignLeft,
} from 'lucide-react';

interface Props {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
  minHeight?: number;
}

const RichTextEditor: FC<Props> = ({
  value,
  onChange,
  placeholder = 'Write here...',
  minHeight = 200,
}) => {
  const editorRef = useRef<HTMLDivElement>(null);
  // Track whether the editor is currently focused so we don't
  // overwrite content the user is actively typing.
  const isFocused = useRef(false);

  // Initialise content once on mount, never on subsequent renders.
  useEffect(() => {
    if (editorRef.current && !isFocused.current) {
      editorRef.current.innerHTML = value;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // If the value is cleared from outside (e.g. new post) reset the div.
  useEffect(() => {
    if (!isFocused.current && editorRef.current && value === '') {
      editorRef.current.innerHTML = '';
    }
  }, [value]);

  const exec = useCallback((command: string, val?: string) => {
    document.execCommand(command, false, val);
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
      editorRef.current.focus();
    }
  }, [onChange]);

  const insertLink = useCallback(() => {
    const url = window.prompt('Enter URL (include https://):', 'https://');
    if (url) exec('createLink', url);
  }, [exec]);

  const handleInput = useCallback(() => {
    if (editorRef.current) onChange(editorRef.current.innerHTML);
  }, [onChange]);

  const toolbarButtons = [
    { icon: <Bold size={14} />,         label: 'Bold',              action: () => exec('bold') },
    { icon: <Italic size={14} />,       label: 'Italic',            action: () => exec('italic') },
    { icon: <Underline size={14} />,    label: 'Underline',         action: () => exec('underline') },
    { icon: <Heading2 size={14} />,     label: 'Heading',           action: () => exec('formatBlock', '<h2>') },
    { icon: <Quote size={14} />,        label: 'Blockquote',        action: () => exec('formatBlock', '<blockquote>') },
    { icon: <List size={14} />,         label: 'Bullet list',       action: () => exec('insertUnorderedList') },
    { icon: <ListOrdered size={14} />,  label: 'Numbered list',     action: () => exec('insertOrderedList') },
    { icon: <LinkIcon size={14} />,     label: 'Insert link',       action: insertLink },
    { icon: <Minus size={14} />,        label: 'Horizontal rule',   action: () => exec('insertHorizontalRule') },
    { icon: <AlignLeft size={14} />,    label: 'Remove formatting', action: () => exec('removeFormat') },
  ];

  return (
    <div className="rte-wrapper">
      <div className="rte-toolbar" role="toolbar" aria-label="Text formatting">
        {toolbarButtons.map(btn => (
          <button
            key={btn.label}
            type="button"
            title={btn.label}
            aria-label={btn.label}
            className="rte-btn"
            onMouseDown={e => { e.preventDefault(); btn.action(); }}
          >
            {btn.icon}
          </button>
        ))}
      </div>
      <div
        ref={editorRef}
        className="rte-body"
        contentEditable
        suppressContentEditableWarning
        dir="ltr"
        onFocus={() => { isFocused.current = true; }}
        onBlur={() => { isFocused.current = false; }}
        onInput={handleInput}
        style={{ minHeight }}
        data-placeholder={placeholder}
      />
    </div>
  );
};

export default RichTextEditor;
