import ErrorMessage from '../../components/ErrorMessage.jsx'

export default function QuestionMessage({ message, onRetry }) {
  return (
    <div className="flex flex-col items-end">
      <p className="max-w-[85%] rounded-2xl rounded-br-md bg-accent px-4 py-2.5 text-white whitespace-pre-wrap wrap-anywhere">
        {message.text}
      </p>
      {message.error && (
        <ErrorMessage onRetry={onRetry} className="mt-2">
          {message.error}
        </ErrorMessage>
      )}
    </div>
  )
}
