"use client";

import { useState, useRef, useEffect, ChangeEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Upload, Download, MessageCircle, Search, User, Bot } from "lucide-react";

interface ResearchPaper {
  id: string;
  title: string;
  authors: string;
  abstract: string;
  pdfUrl: string;
  link: string;
  uploadDate: string;
}

interface ChatMessage {
  id: string;
  content: string;
  sender: "user" | "ai";
  timestamp: string;
}

export default function ResearchPaperSharingApp() {
  // State for papers
  const [papers, setPapers] = useState<ResearchPaper[]>([
    {
      id: "1",
      title: "Attention Is All You Need",
      authors: "Vaswani et al.",
      abstract:
        "We propose a new simple network architecture based solely on attention mechanisms, dispensing with recurrence and convolutions entirely.",
      pdfUrl: "/papers/attention.pdf",
      link: "https://arxiv.org/abs/1706.03762",
      uploadDate: "2024-01-15",
    },
    {
      id: "2",
      title:
        "BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding",
      authors: "Devlin et al.",
      abstract:
        "We introduce a new language representation model called BERT, which stands for Bidirectional Encoder Representations from Transformers.",
      pdfUrl: "/papers/bert.pdf",
      link: "https://arxiv.org/abs/1810.04805",
      uploadDate: "2024-01-10",
    },
  ]);

  // State for form
  const [title, setTitle] = useState("");
  const [authors, setAuthors] = useState("");
  const [abstract, setAbstract] = useState("");
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [link, setLink] = useState("");

  // State for chat
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: "1",
      content:
        "Hello! I'm your research assistant. Ask me anything about the papers you've uploaded.",
      sender: "ai",
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    },
  ]);
  const [userMessage, setUserMessage] = useState("");
  const [isUploading, setIsUploading] = useState(false);

  // Search state
  const [searchQuery, setSearchQuery] = useState("");

  // Chat scroll ref
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setPdfFile(e.target.files[0]);
    }
  };

  const handleUpload = () => {
    if (!title || !authors || !abstract || !pdfFile || !link) {
      alert("Please fill all fields and select a PDF file");
      return;
    }

    setIsUploading(true);

    // Simulate upload process
    setTimeout(() => {
      const newPaper: ResearchPaper = {
        id: Date.now().toString(),
        title,
        authors,
        abstract,
        pdfUrl: URL.createObjectURL(pdfFile),
        link,
        uploadDate: new Date().toISOString().split("T")[0],
      };

      setPapers([newPaper, ...papers]);

      // Reset form
      setTitle("");
      setAuthors("");
      setAbstract("");
      setPdfFile(null);
      setLink("");
      if (fileInputRef.current) fileInputRef.current.value = "";

      setIsUploading(false);

      // Add confirmation message to chat
      setChatMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          content: `Successfully uploaded "${title}"! How can I help you with this paper?`,
          sender: "ai",
          timestamp: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);
    }, 1500);
  };

  const handleSendMessage = () => {
    if (!userMessage.trim()) return;

    // Add user message
    const newUserMessage: ChatMessage = {
      id: Date.now().toString(),
      content: userMessage,
      sender: "user",
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setChatMessages((prev) => [...prev, newUserMessage]);
    setUserMessage("");

    // Simulate AI response
    setTimeout(() => {
      const aiResponses = [
        "Based on the research papers you've shared, I recommend looking into recent advancements in transformer architectures.",
        "The methodology described in these papers could benefit from additional validation experiments.",
        "I found several related papers that might be of interest. Would you like me to share the links?",
        "The findings align with current trends in the field. Have you considered exploring the ethical implications?",
        "I can help you summarize key points or identify potential research gaps in these papers.",
      ];

      const randomResponse =
        aiResponses[Math.floor(Math.random() * aiResponses.length)];

      const aiMessage: ChatMessage = {
        id: Date.now().toString(),
        content: randomResponse,
        sender: "ai",
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      setChatMessages((prev) => [...prev, aiMessage]);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // Filtered papers
  const filteredPapers = papers.filter(
    (paper) =>
      paper.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      paper.authors.toLowerCase().includes(searchQuery.toLowerCase()) ||
      paper.abstract.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-800 md:text-4xl">
            Research Paper Hub
          </h1>
          <p className="mt-2 text-gray-600">
            Share, discover, and discuss academic research
          </p>
        </header>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Left Column - Upload Form */}
          <div className="lg:col-span-1">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="h-5 w-5" />
                  Upload Research Paper
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Title</Label>
                  <Input
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter paper title"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="authors">Authors</Label>
                  <Input
                    id="authors"
                    value={authors}
                    onChange={(e) => setAuthors(e.target.value)}
                    placeholder="Author names (comma separated)"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="abstract">Abstract</Label>
                  <Textarea
                    id="abstract"
                    value={abstract}
                    onChange={(e) => setAbstract(e.target.value)}
                    placeholder="Enter abstract"
                    rows={4}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="pdf">PDF File</Label>
                  <Input
                    id="pdf"
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept=".pdf"
                  />
                  {pdfFile && (
                    <p className="text-sm text-gray-500">
                      Selected: {pdfFile.name}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="link">External Link</Label>
                  <Input
                    id="link"
                    value={link}
                    onChange={(e) => setLink(e.target.value)}
                    placeholder="https://example.com/paper"
                  />
                </div>

                <Button
                  onClick={handleUpload}
                  disabled={isUploading}
                  className="w-full"
                >
                  {isUploading ? "Uploading..." : "Upload Paper"}
                </Button>
              </CardContent>
            </Card>

            {/* AI Chatbot */}
            <Card className="mt-8 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="h-5 w-5" />
                  Research Assistant
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div className="flex-1 space-y-4 rounded-lg border p-4 h-64 overflow-y-auto">
                  {chatMessages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${
                        message.sender === "user"
                          ? "justify-end"
                          : "justify-start"
                      }`}
                    >
                      <div
                        className={`max-w-[80%] rounded-lg p-3 ${
                          message.sender === "user"
                            ? "bg-blue-500 text-white"
                            : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        <div className="flex items-center gap-2 mb-1">
                          {message.sender === "user" ? (
                            <User className="h-4 w-4" />
                          ) : (
                            <Bot className="h-4 w-4" />
                          )}
                          <span className="text-xs font-medium">
                            {message.sender === "user" ? "You" : "Assistant"}
                          </span>
                          <span className="text-xs opacity-70">
                            {message.timestamp}
                          </span>
                        </div>
                        <p>{message.content}</p>
                      </div>
                    </div>
                  ))}
                  <div ref={chatEndRef} />
                </div>

                <div className="flex gap-2">
                  <Textarea
                    value={userMessage}
                    onChange={(e) => setUserMessage(e.target.value)}
                    onKeyDown={handleKeyPress}
                    placeholder="Ask about research papers..."
                    rows={2}
                  />
                  <Button onClick={handleSendMessage} className="self-end">
                    Send
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Paper List */}
          <div className="lg:col-span-2">
            <Card className="shadow-lg">
              <CardHeader>
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <CardTitle>Research Papers</CardTitle>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
                    <Input
                      placeholder="Search papers..."
                      className="pl-10"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {filteredPapers.length > 0 ? (
                  filteredPapers.map((paper) => (
                    <Card
                      key={paper.id}
                      className="hover:shadow-md transition-shadow"
                    >
                      <CardContent className="p-6">
                        <div className="flex flex-col gap-4 md:flex-row">
                          <div className="flex-shrink-0">
                            <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16 flex items-center justify-center">
                              <Download className="h-8 w-8 text-gray-500" />
                            </div>
                          </div>

                          <div className="flex-1">
                            <h3 className="text-xl font-bold text-gray-800">
                              {paper.title}
                            </h3>
                            <p className="text-gray-600 mt-1">
                              {paper.authors}
                            </p>

                            <p className="mt-3 text-gray-700 line-clamp-2">
                              {paper.abstract}
                            </p>

                            <div className="flex flex-wrap gap-2 mt-4">
                              <Button variant="outline" size="sm" asChild>
                                <a
                                  href={paper.pdfUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  View PDF
                                </a>
                              </Button>
                              <Button variant="outline" size="sm" asChild>
                                <a
                                  href={paper.link}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  External Link
                                </a>
                              </Button>
                              <span className="text-sm text-gray-500 self-center">
                                Uploaded: {paper.uploadDate}
                              </span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <p className="text-gray-500 text-center">
                    No papers found.
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
