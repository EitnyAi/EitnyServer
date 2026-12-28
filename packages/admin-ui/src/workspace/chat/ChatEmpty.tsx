import eitnyLogo from '../intro/eitny-logo.png'

export function ChatEmpty() {
  return (
    <div className="chat-empty">
      <img src={eitnyLogo} alt="" className="chat-empty-mark" />
      <h1>How can I help you today?</h1>
    </div>
  )
}
