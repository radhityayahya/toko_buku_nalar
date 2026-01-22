import { useState, useEffect } from "react";
import { dummyMessages } from "../../services/dataService";
import {
  Search,
  Mail,
  MailOpen,
  Trash2,
  Reply,
  CheckCircle,
  Clock,
  Send,
  MoreHorizontal,
} from "lucide-react";
import { useToast } from "../../context/ToastContext";
import ConfirmationModal from "../../components/ui/ConfirmationModal";

const UserMessagesPage = () => {
  const [messages, setMessages] = useState([]);
  const [filteredMessages, setFilteredMessages] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [replyText, setReplyText] = useState("");
  const [confirmModal, setConfirmModal] = useState({
    isOpen: false,
    title: "",
    message: "",
    confirmText: "",
    cancelText: "",
    onConfirm: () => {},
  });

  const toast = useToast();

  useEffect(() => {
    setMessages(dummyMessages);
    setFilteredMessages(dummyMessages);
    // Auto select first only on desktop
    if (dummyMessages.length > 0 && window.innerWidth >= 1024) setSelectedMessage(dummyMessages[0]);
  }, []);

  useEffect(() => {
    if (searchTerm) {
      const lower = searchTerm.toLowerCase();
      const result = messages.filter(
        (m) =>
          m.name.toLowerCase().includes(lower) ||
          m.subject.toLowerCase().includes(lower) ||
          m.email.toLowerCase().includes(lower),
      );
      setFilteredMessages(result);
    } else {
      setFilteredMessages(messages);
    }
  }, [searchTerm, messages]);

  const executeDelete = (id) => {
    const updated = messages.filter((m) => m.id !== id);
    setMessages(updated);
    setFilteredMessages(updated); // Update filtered list too
    if (selectedMessage?.id === id) setSelectedMessage(null);
    toast.success("Pesan berhasil dihapus");
  };

  const handleDelete = (id) => {
    setConfirmModal({
      isOpen: true,
      title: "Hapus Pesan",
      message: "Apakah Anda yakin ingin menghapus pesan ini?",
      confirmText: "Hapus",
      cancelText: "Batal",
      onConfirm: () => executeDelete(id),
    });
  };

  const handleMarkAsRead = (message) => {
    const updated = messages.map((m) => (m.id === message.id ? { ...m, status: "Read" } : m));
    setMessages(updated);
    setSelectedMessage({ ...message, status: "Read" });
  };

  const handleReply = () => {
    if (!replyText.trim()) return;
    toast.success(`Balasan terkirim ke ${selectedMessage.email}`);

    const updated = messages.map((m) => (m.id === selectedMessage.id ? { ...m, status: "Replied" } : m));
    setMessages(updated);
    setSelectedMessage({ ...selectedMessage, status: "Replied" });
    setReplyText("");
  };

  return (
    <div className="font-sans h-[calc(100vh-140px)] flex flex-col">
      <ConfirmationModal
        isOpen={confirmModal.isOpen}
        onClose={() => setConfirmModal({ ...confirmModal, isOpen: false })}
        onConfirm={confirmModal.onConfirm}
        title={confirmModal.title}
        message={confirmModal.message}
        confirmText={confirmModal.confirmText}
        cancelText={confirmModal.cancelText}
      />
      {/* Header */}
      <div className="bg-white p-4 rounded-3xl shadow-sm border border-gray-100 mb-6 flex flex-col md:flex-row gap-4 justify-between items-center shrink-0">
        <div className="flex-1 w-full md:w-auto flex items-center gap-4 bg-gray-50 px-4 py-3 rounded-2xl border border-transparent focus-within:bg-white focus-within:border-gray-200 transition-all">
          <Search className="text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Cari Pesan..."
            className="bg-transparent border-none outline-none w-full text-sm font-medium text-gray-700 placeholder:text-gray-400"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 h-full min-h-0 relative">
        {/* Message List */}
        <div
          className={`col-span-12 lg:col-span-5 bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden flex flex-col transition-all ${selectedMessage ? "hidden lg:flex" : "flex"}`}>
          <div className="p-4 border-b border-gray-50 bg-gray-50/50 flex justify-between items-center shrink-0">
            <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide">Kotak Masuk</h3>
            <span className="text-xs font-bold bg-gray-200 text-gray-600 px-2 py-0.5 rounded-md">
              {messages.length}
            </span>
          </div>
          <div className="overflow-y-auto flex-1 p-2 space-y-2 custom-scrollbar">
            {filteredMessages.map((msg) => (
              <div
                key={msg.id}
                onClick={() => {
                  setSelectedMessage(msg);
                  if (msg.status === "Unread") handleMarkAsRead(msg);
                }}
                className={`p-4 rounded-2xl cursor-pointer transition-all border ${
                  selectedMessage?.id === msg.id
                    ? "bg-purple-50 border-purple-100 shadow-sm"
                    : "bg-white hover:bg-gray-50 border-transparent hover:border-gray-100"
                }`}>
                <div className="flex justify-between items-start mb-1">
                  <h4
                    className={`font-bold text-sm truncate pr-2 ${
                      selectedMessage?.id === msg.id ? "text-purple-900" : "text-gray-900"
                    }`}>
                    {msg.name}
                  </h4>
                  <span
                    className={`text-[10px] whitespace-nowrap ${
                      selectedMessage?.id === msg.id ? "text-purple-700" : "text-gray-400"
                    }`}>
                    {msg.date.split(" ")[0]}
                  </span>
                </div>
                <p
                  className={`text-xs font-medium truncate mb-2 ${
                    selectedMessage?.id === msg.id ? "text-gray-700" : "text-gray-500"
                  }`}>
                  {msg.subject}
                </p>
                <div className="flex justify-between items-center">
                  <p className={`text-[10px] truncate max-w-[70%] text-gray-400`}>{msg.message}</p>

                  {msg.status === "Unread" && <span className="w-2 h-2 rounded-full bg-blue-500"></span>}
                  {msg.status === "Replied" && <Reply size={12} className="text-purple-500" />}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Message Content */}
        {selectedMessage && (
          <div className="fixed inset-0 z-50 lg:static lg:z-auto lg:col-span-7 bg-white lg:rounded-3xl lg:border lg:border-gray-100 lg:shadow-sm overflow-hidden flex flex-col">
            {/* Message Header */}
            <div className="p-6 border-b border-gray-100 shrink-0">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setSelectedMessage(null)}
                    className="lg:hidden p-2 -ml-2 text-gray-500 hover:bg-gray-100 rounded-full">
                    <Reply className="rotate-180" size={20} />
                  </button>
                  <h2 className="text-xl font-bold text-gray-900 leading-tight">
                    {selectedMessage.subject}
                  </h2>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleDelete(selectedMessage.id)}
                    className="p-2 text-gray-400 hover:text-red-500 rounded-full hover:bg-red-50 transition-colors"
                    title="Delete">
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <img
                  src={selectedMessage.avatar}
                  alt=""
                  className="w-12 h-12 rounded-full bg-gray-100"
                />
                <div className="flex-1">
                  <p className="text-sm font-bold text-gray-900">
                    {selectedMessage.name}{" "}
                    <span className="text-gray-400 font-normal">&lt;{selectedMessage.email}&gt;</span>
                  </p>
                  <p className="text-xs text-gray-500">{selectedMessage.date}</p>
                </div>
                <div
                  className={`px-3 py-1 rounded-full text-xs font-bold border flex items-center gap-2 ${
                    selectedMessage.status === "Unread"
                      ? "bg-blue-50 text-blue-600 border-blue-100"
                      : selectedMessage.status === "Replied"
                        ? "bg-purple-50 text-purple-600 border-purple-100"
                        : "bg-gray-50 text-gray-600 border-gray-200"
                  }`}>
                  {selectedMessage.status === "Unread" ? (
                    <Mail size={14} />
                  ) : selectedMessage.status === "Replied" ? (
                    <Reply size={14} />
                  ) : (
                    <MailOpen size={14} />
                  )}
                  {selectedMessage.status}
                </div>
              </div>
            </div>

            {/* Message Body */}
            <div className="p-8 flex-1 overflow-y-auto bg-gray-50/30">
              <p className="text-gray-800 leading-relaxed whitespace-pre-wrap">
                {selectedMessage.message}
              </p>
            </div>

            {/* Reply Box */}
            <div className="p-6 bg-white border-t border-gray-100 shrink-0 mb-safe">
              <div className="relative">
                <textarea
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Tulis balasan Anda di sini..."
                  className="w-full bg-gray-50 rounded-2xl p-4 pr-14 text-sm font-medium border border-transparent focus:bg-white focus:border-gray-200 outline-none transition-all resize-none h-24"></textarea>
                <button
                  onClick={handleReply}
                  disabled={!replyText.trim()}
                  className={`absolute bottom-3 right-3 p-2 rounded-xl transition-all ${
                    replyText.trim()
                      ? "bg-gray-900 text-white shadow-lg hover:bg-black"
                      : "bg-gray-200 text-gray-400 cursor-not-allowed"
                  }`}>
                  <Send size={18} />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Empty State for Desktop */}
        {!selectedMessage && (
          <div className="hidden lg:flex lg:col-span-7 bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden flex-col items-center justify-center text-center p-8">
            <MailOpen className="text-gray-200 mb-4" size={64} />
            <h3 className="text-gray-900 font-bold text-lg mb-2">Tidak Ada Pesan Dipilih</h3>
            <p className="text-gray-400 max-w-xs mx-auto">
              Pilih pesan dari daftar untuk melihat detail dan membalas.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
export default UserMessagesPage;
