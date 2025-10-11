import React, { useState, Fragment } from 'react';
import { Property, VerificationStatus, Document, PurchaseRequest } from '../types';
import { ShieldCheckIcon, ClockIcon, CheckCircleIcon, XCircleIcon, EyeIcon, PencilIcon, ChevronDownIcon } from './icons';

interface DeveloperDashboardProps {
  properties: Property[];
  onUpdateVerification: (propertyId: string, status: VerificationStatus, reason?: string) => void;
  onUpdateDocument: (propertyId: string, docKey: keyof Pick<Property, 'saleDeed' | 'taxReceipt' | 'encumbranceCertificate'>, status: VerificationStatus, remark?: string) => void;
  onUpdateBuyerDocument: (propertyId: string, docKey: keyof Omit<PurchaseRequest, 'buyerName' | 'buyerContact' | 'offerValue'>, status: VerificationStatus, remark?: string) => void;
  onApproveTransfer: (propertyId: string) => void;
  onRejectPurchase: (propertyId: string, reason: string) => void;
  onBackToMap: () => void;
}

const docStatusConfig = {
    pending: { Icon: ClockIcon, text: 'Pending', className: 'bg-amber-500/20 text-amber-300' },
    verified: { Icon: CheckCircleIcon, text: 'Verified', className: 'bg-teal-500/20 text-teal-300' },
    rejected: { Icon: XCircleIcon, text: 'Rejected', className: 'bg-red-500/20 text-red-300' },
};

const DocumentRow: React.FC<{
    doc: Document,
    docName: string,
    docKey: any,
    propertyId: string,
    onUpdate: (propertyId: string, docKey: any, status: VerificationStatus, remark?: string) => void
}> = ({ doc, docName, docKey, propertyId, onUpdate }) => {

    const handleReject = () => {
        const remark = window.prompt(`Please provide a reason for rejecting the ${docName}:`);
        if (remark && remark.trim()) {
            onUpdate(propertyId, docKey, 'rejected', remark.trim());
        } else if (remark !== null) {
            alert("A reason is required to reject a document.");
        }
    };

    const handleAddRemark = () => {
        const remark = window.prompt(`Add/Edit remark for ${docName}:`, doc.remark || '');
        if (remark !== null) {
            onUpdate(propertyId, docKey, doc.status, remark.trim());
        }
    };
    
    const config = docStatusConfig[doc.status];

    return (
        <li className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-3 bg-[#234C6A]/50 rounded-md transition-colors hover:bg-[#2a3f52]">
            <div className="flex-1 min-w-0">
                <p className="font-semibold text-slate-200">{docName}</p>
                <p className="text-xs font-mono text-teal-300 truncate" title={doc.fileName}>{doc.fileName}</p>
                {doc.remark && (
                    <p className="text-xs text-amber-300 mt-1 italic">
                        <span className="font-semibold">Remark:</span> {doc.remark}
                    </p>
                )}
            </div>
            <div className="flex-shrink-0">
                 <div className={`inline-flex items-center gap-2 text-xs font-bold px-3 py-1 rounded-full ${config.className}`}>
                    <config.Icon className="h-4 w-4" />
                    <span>{config.text}</span>
                </div>
            </div>
            <div className="flex items-center gap-1 flex-shrink-0">
                <button title="View Document (simulated)" className="p-2 text-slate-400 hover:text-white hover:bg-[#234C6A] rounded-full transition-colors"><EyeIcon className="h-5 w-5"/></button>
                <button onClick={handleAddRemark} title="Add/Edit Remark" className="p-2 text-slate-400 hover:text-white hover:bg-[#234C6A] rounded-full transition-colors"><PencilIcon className="h-5 w-5"/></button>
                <button onClick={() => onUpdate(propertyId, docKey, 'verified')} title="Verify Document" className="p-2 text-teal-500 hover:text-white hover:bg-teal-500 rounded-full transition-colors disabled:opacity-50 disabled:text-teal-500/30 disabled:hover:bg-transparent" disabled={doc.status === 'verified'}><CheckCircleIcon className="h-5 w-5"/></button>
                <button onClick={handleReject} title="Reject Document" className="p-2 text-red-500 hover:text-white hover:bg-red-500 rounded-full transition-colors disabled:opacity-50 disabled:text-red-500/30 disabled:hover:bg-transparent" disabled={doc.status === 'rejected'}><XCircleIcon className="h-5 w-5"/></button>
            </div>
        </li>
    );
};


const DeveloperDashboard: React.FC<DeveloperDashboardProps> = ({ properties, onUpdateVerification, onUpdateDocument, onUpdateBuyerDocument, onApproveTransfer, onRejectPurchase, onBackToMap }) => {
  const [expandedRow, setExpandedRow] = useState<string | null>(null);

  const handleToggleRow = (propertyId: string) => {
    setExpandedRow(prev => (prev === propertyId ? null : propertyId));
  };
  
  const handleFinalReject = (propertyId: string) => {
    const reason = window.prompt("Provide a reason for rejecting this property verification:");
    if (reason && reason.trim()) onUpdateVerification(propertyId, 'rejected', reason.trim());
    else if (reason !== null) alert("A reason is required.");
  };

  const handlePurchaseReject = (propertyId: string) => {
      const reason = window.prompt("Provide a reason for rejecting this purchase request:");
      if (reason && reason.trim()) onRejectPurchase(propertyId, reason.trim());
      else if (reason !== null) alert("A reason is required.");
  }

  const getOverallStatusBadge = (prop: Property) => {
      if (prop.transactionStatus === 'purchase_pending') {
          return <span className="bg-amber-500/20 text-amber-300">Purchase Pending</span>
      }
      if (prop.transactionStatus === 'sold') {
          return <span className="bg-slate-600 text-slate-300">Sold</span>
      }
      const config = docStatusConfig[prop.verificationStatus];
      return <span className={config.className}><config.Icon className="h-4 w-4 inline-block mr-1" />{config.text}</span>;
  }

  return (
    <div className="absolute inset-0 pt-16 bg-[#1B3C53] text-white z-20 overflow-y-auto animate-fadeInUp">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-white flex items-center gap-3"><ShieldCheckIcon className="h-8 w-8 text-amber-400" />Developer Dashboard</h1>
          <button onClick={onBackToMap} className="px-4 py-2 bg-[#636CCB] text-white font-semibold rounded-lg shadow-md hover:bg-[#525AC2] focus:outline-none focus:ring-2 focus:ring-[#6E8CFB]">Back to Map</button>
        </div>

        <div className="bg-[#234C6A]/50 rounded-lg border border-[#4A6E8A] shadow-xl overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-slate-300">
                    <thead className="text-xs text-slate-400 uppercase bg-[#234C6A]/50">
                        <tr>
                            <th scope="col" className="px-6 py-4 w-12"></th>
                            <th scope="col" className="px-6 py-4">Survey No.</th>
                            <th scope="col" className="px-6 py-4">Owner</th>
                            <th scope="col" className="px-6 py-4 text-center">Seller Docs Verified</th>
                            <th scope="col" className="px-6 py-4 text-center">Overall Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {properties.map(prop => {
                            const isExpanded = expandedRow === prop.id;
                            const allSellerDocsVerified = prop.saleDeed.status === 'verified' && prop.taxReceipt.status === 'verified' && prop.encumbranceCertificate.status === 'verified';
                            const allBuyerDocsVerified = prop.purchaseRequest ? prop.purchaseRequest.identityProof.status === 'verified' && prop.purchaseRequest.addressProof.status === 'verified' && prop.purchaseRequest.panCard.status === 'verified' : false;
                            
                            return (
                                <Fragment key={prop.id}>
                                    <tr className="bg-[#234C6A] border-b border-[#4A6E8A] hover:bg-[#2a3f52] cursor-pointer transition-colors" onClick={() => handleToggleRow(prop.id)}>
                                        <td className="px-6 py-4 text-center"><ChevronDownIcon className={`h-5 w-5 text-slate-400 transition-transform duration-200 ${isExpanded ? 'transform rotate-180' : ''}`} /></td>
                                        <th scope="row" className="px-6 py-4 font-medium text-white whitespace-nowrap">{prop.surveyNumber}</th>
                                        <td className="px-6 py-4">{prop.ownerName}</td>
                                        <td className="px-6 py-4 text-center">
                                            <div className="flex justify-center items-center gap-2" title={`Sale Deed | Tax Receipt | EC`}>
                                                <CheckCircleIcon className={`h-5 w-5 ${prop.saleDeed.status === 'verified' ? 'text-teal-500' : 'text-slate-600'}`} />
                                                <CheckCircleIcon className={`h-5 w-5 ${prop.taxReceipt.status === 'verified' ? 'text-teal-500' : 'text-slate-600'}`} />
                                                <CheckCircleIcon className={`h-5 w-5 ${prop.encumbranceCertificate.status === 'verified' ? 'text-teal-500' : 'text-slate-600'}`} />
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <div className="inline-flex items-center gap-2 text-xs font-bold px-3 py-1 rounded-full">{getOverallStatusBadge(prop)}</div>
                                        </td>
                                    </tr>
                                    {isExpanded && (
                                        <tr className="bg-[#1c394f]">
                                            <td colSpan={5} className="p-0">
                                                <div className="p-4 space-y-4">
                                                    <div>
                                                        <h4 className="text-md font-semibold mb-3 text-[#6E8CFB]">Seller Document Verification</h4>
                                                        <ul className="space-y-2">
                                                            <DocumentRow doc={prop.saleDeed} docName="Sale Deed" docKey="saleDeed" propertyId={prop.id} onUpdate={onUpdateDocument}/>
                                                            <DocumentRow doc={prop.taxReceipt} docName="Tax Receipt" docKey="taxReceipt" propertyId={prop.id} onUpdate={onUpdateDocument}/>
                                                            <DocumentRow doc={prop.encumbranceCertificate} docName="Encumbrance Certificate" docKey="encumbranceCertificate" propertyId={prop.id} onUpdate={onUpdateDocument}/>
                                                        </ul>
                                                    </div>

                                                    {prop.purchaseRequest && (
                                                        <div className="border-t border-[#4A6E8A] pt-4">
                                                            <h4 className="text-md font-semibold mb-3 text-amber-400">Purchase Request from: {prop.purchaseRequest.buyerName}</h4>
                                                            <ul className="space-y-2">
                                                                <DocumentRow doc={prop.purchaseRequest.identityProof} docName="Identity Proof" docKey="identityProof" propertyId={prop.id} onUpdate={onUpdateBuyerDocument}/>
                                                                <DocumentRow doc={prop.purchaseRequest.addressProof} docName="Address Proof" docKey="addressProof" propertyId={prop.id} onUpdate={onUpdateBuyerDocument}/>
                                                                <DocumentRow doc={prop.purchaseRequest.panCard} docName="PAN Card" docKey="panCard" propertyId={prop.id} onUpdate={onUpdateBuyerDocument}/>
                                                            </ul>
                                                        </div>
                                                    )}

                                                    <div className="border-t border-[#4A6E8A] pt-4">
                                                        <h4 className="text-md font-semibold mb-3 text-[#6E8CFB]">Finalize Status</h4>
                                                        {prop.transactionStatus === 'purchase_pending' ? (
                                                            <div className="flex justify-end gap-3">
                                                                <button onClick={() => handlePurchaseReject(prop.id)} className="px-4 py-2 font-semibold rounded-lg shadow-md bg-red-600 hover:bg-red-700 text-white">Reject Purchase</button>
                                                                <button onClick={() => onApproveTransfer(prop.id)} disabled={!allBuyerDocsVerified} title={!allBuyerDocsVerified ? 'All buyer documents must be verified first.' : 'Approve sale and transfer ownership.'} className="px-4 py-2 font-semibold rounded-lg shadow-md bg-teal-600 hover:bg-teal-700 text-white disabled:bg-slate-600 disabled:cursor-not-allowed">Approve Transfer</button>
                                                            </div>
                                                        ) : (
                                                            <>
                                                                {prop.verificationStatus === 'rejected' && prop.rejectionReason && <p className="text-sm text-red-300 mb-3 italic">Reason: {prop.rejectionReason}</p>}
                                                                <div className="flex justify-end gap-3">
                                                                    <button onClick={() => handleFinalReject(prop.id)} className="px-4 py-2 font-semibold rounded-lg shadow-md bg-red-600 hover:bg-red-700 text-white">Reject Property</button>
                                                                    <button onClick={() => onUpdateVerification(prop.id, 'verified')} disabled={!allSellerDocsVerified} title={!allSellerDocsVerified ? 'All seller documents must be verified first.' : 'Mark this property as fully verified.'} className="px-4 py-2 font-semibold rounded-lg shadow-md bg-teal-600 hover:bg-teal-700 text-white disabled:bg-slate-600 disabled:cursor-not-allowed">Approve Property</button>
                                                                </div>
                                                            </>
                                                        )}
                                                    </div>
                                                </div>
                                            </td>
                                        </tr>
                                    )}
                                </Fragment>
                            );
                        })}
                    </tbody>
                </table>
            </div>
             {properties.length === 0 && <div className="text-center py-16 text-slate-400"><p>No properties submitted for verification.</p></div>}
        </div>
      </div>
    </div>
  );
};

export default DeveloperDashboard;